#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""上机模拟OJ本地评测服务（仅Python标准库 + 本机gcc）。

启动：
    python quiz/oj/server.py
默认监听 http://127.0.0.1:8787
打开：
    http://127.0.0.1:8787/quiz/
"""
import ctypes
import http.server
import json
import os
import shutil
import socketserver
import subprocess
import sys
import tempfile
import time
import urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
QUIZ_DIR = os.path.dirname(HERE)
SITE_DIR = os.path.dirname(QUIZ_DIR)
REPO_DIR = os.path.dirname(os.path.dirname(os.path.dirname(SITE_DIR)))
PROBLEMS_FILE = os.path.join(HERE, 'problems.json')
PORT = int(os.environ.get('PORT') or os.environ.get('OJ_PORT', '8787'))
HOST = os.environ.get('OJ_HOST') or ('0.0.0.0' if os.environ.get('PORT') else '127.0.0.1')
TIME_LIMIT = 2.0
MEM_LIMIT_MB = 128
OUT_LIMIT = 1024 * 1024
MAX_CODE = 100000
MAX_BODY = 262144

with open(PROBLEMS_FILE, 'r', encoding='utf-8') as f:
    PROBLEMS = {p['id']: p for p in json.load(f)}

WIN = os.name == 'nt'


def norm(text):
    return text.replace('\r\n', '\n').replace('\r', '\n')

def judge_equal(got, want):
    """与洛谷一致：忽略行末空格与文尾回车。"""
    def clean(s):
        return [line.rstrip(' \t') for line in norm(s).rstrip('\n').split('\n')]
    return clean(got) == clean(want)


def make_job_object(mem_bytes):
    """Windows：用Job Object限制子进程内存，返回(job handle, query_fn)或(None, None)。"""
    if not WIN:
        return None, None
    import ctypes
    from ctypes import wintypes
    try:
        k = ctypes.windll.kernel32
        k.CreateJobObjectW.argtypes = [ctypes.c_void_p, ctypes.c_wchar_p]
        k.CreateJobObjectW.restype = ctypes.c_void_p
        job = k.CreateJobObjectW(None, None)
        if not job:
            return None, None

        class IO_COUNTERS(ctypes.Structure):
            _fields_ = [(n, ctypes.c_ulonglong) for n in
                        ('ReadOperationCount', 'WriteOperationCount', 'OtherOperationCount',
                         'ReadTransferCount', 'WriteTransferCount', 'OtherTransferCount')]

        class JOBOBJECT_EXTENDED_LIMIT_INFORMATION(ctypes.Structure):
            _fields_ = [('BasicLimitInformation', ctypes.c_byte * 48),
                        ('IoInfo', IO_COUNTERS),
                        ('ProcessMemoryLimit', ctypes.c_size_t),
                        ('JobMemoryLimit', ctypes.c_size_t),
                        ('PeakProcessMemoryUsed', ctypes.c_size_t),
                        ('PeakJobMemoryUsed', ctypes.c_size_t)]

        class JOBOBJECT_BASIC_ACCOUNTING_INFORMATION(ctypes.Structure):
            _fields_ = [('TotalUserTime', ctypes.c_ulonglong),
                        ('TotalKernelTime', ctypes.c_ulonglong),
                        ('ThisPeriodTotalUserTime', ctypes.c_ulonglong),
                        ('ThisPeriodTotalKernelTime', ctypes.c_ulonglong),
                        ('TotalPageFaultCount', ctypes.c_ulonglong),
                        ('TotalProcesses', ctypes.c_ulong),
                        ('ActiveProcesses', ctypes.c_ulong),
                        ('TotalTerminatedProcesses', ctypes.c_ulong),
                        ('PeakProcessMemoryUsed', ctypes.c_size_t),
                        ('PeakJobMemoryUsed', ctypes.c_size_t)]

        info = JOBOBJECT_EXTENDED_LIMIT_INFORMATION()
        # JOB_OBJECT_LIMIT_PROCESS_MEMORY = 0x100, JOB_OBJECT_LIMIT_JOB_MEMORY = 0x200
        ctypes.c_uint32.from_buffer(info, 0).value = 0x300
        info.ProcessMemoryLimit = mem_bytes
        info.JobMemoryLimit = mem_bytes
        k.SetInformationJobObject.argtypes = [ctypes.c_void_p, ctypes.c_int,
                                              ctypes.c_void_p, ctypes.c_uint32]
        k.SetInformationJobObject(job, 9, ctypes.byref(info), ctypes.sizeof(info))
        k.AssignProcessToJobObject.argtypes = [ctypes.c_void_p, ctypes.c_void_p]
        k.QueryInformationJobObject.argtypes = [ctypes.c_void_p, ctypes.c_int,
                                                ctypes.c_void_p, ctypes.c_uint32,
                                                ctypes.POINTER(ctypes.c_uint32)]

        def peak_memory():
            acc = JOBOBJECT_BASIC_ACCOUNTING_INFORMATION()
            need = ctypes.c_uint32()
            ok = k.QueryInformationJobObject(job, 6, ctypes.byref(acc),
                                             ctypes.sizeof(acc), ctypes.byref(need))
            return acc.PeakJobMemoryUsed if ok else 0

        return job, peak_memory
    except Exception:
        return None, None


def close_job(job):
    if job and WIN:
        try:
            ctypes.windll.kernel32.CloseHandle(job)
        except Exception:
            pass


def preexec_limits():
    if WIN:
        return
    import resource
    resource.setrlimit(resource.RLIMIT_CPU, (int(TIME_LIMIT) + 1, int(TIME_LIMIT) + 1))
    mem = MEM_LIMIT_MB * 1024 * 1024
    resource.setrlimit(resource.RLIMIT_AS, (mem, mem))
    resource.setrlimit(resource.RLIMIT_FSIZE, (8 * 1024 * 1024, 8 * 1024 * 1024))


def compile_code(code, workdir):
    src = os.path.join(workdir, 'main.c')
    exe = os.path.join(workdir, 'main.exe')
    with open(src, 'w', encoding='utf-8', newline='\n') as f:
        f.write(code)
    try:
        r = subprocess.run(['gcc', '-std=c11', '-O2', '-o', exe, src, '-lm'],
                           capture_output=True, text=True, cwd=workdir,
                           timeout=12)
    except subprocess.TimeoutExpired:
        return None, '编译超时'
    if r.returncode != 0:
        return None, norm(r.stderr or '编译失败')[:4000]
    return exe, ''


def run_one(exe, workdir, idx, test, reveal=False):
    name = test.get('name') or ('#%d' % idx)
    for fn in (test.get('setupFiles') or {}):
        with open(os.path.join(workdir, fn), 'w', encoding='utf-8', newline='\n') as f:
            f.write(test['setupFiles'][fn])
    for fn in (test.get('expectedFiles') or {}):
        fp = os.path.join(workdir, fn)
        if os.path.exists(fp):
            os.remove(fp)
    stdin_data = (test.get('input') or '').encode('utf-8')
    job, peak_fn = make_job_object(MEM_LIMIT_MB * 1024 * 1024)
    t0 = time.perf_counter()
    try:
        p = subprocess.Popen([exe], stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                             stderr=subprocess.PIPE, cwd=workdir,
                             preexec_fn=preexec_limits if not WIN else None)
        if job:
            try:
                ctypes.windll.kernel32.AssignProcessToJobObject(job, int(p._handle))
            except Exception:
                pass
        try:
            out_b, err_b = p.communicate(input=stdin_data, timeout=TIME_LIMIT)
            rc = p.returncode
        except subprocess.TimeoutExpired:
            if WIN:
                subprocess.run(['taskkill', '/T', '/F', '/PID', str(p.pid)], capture_output=True)
            else:
                p.kill()
            p.communicate()
            return dict(index=idx, name=name, status='TLE', timeMs=int((time.perf_counter() - t0) * 1000),
                        memoryKb=0, message='超过%.1f秒' % TIME_LIMIT)
    except OSError as e:
        return dict(index=idx, name=name, status='RE', timeMs=int((time.perf_counter() - t0) * 1000),
                    memoryKb=0, message=str(e))
    finally:
        peak = peak_fn() if peak_fn else 0
        close_job(job)
    ms = int((time.perf_counter() - t0) * 1000)
    mem_kb = int(peak / 1024)
    out = norm(out_b.decode('utf-8', 'replace'))
    err = norm(err_b.decode('utf-8', 'replace'))
    base = dict(index=idx, name=name, timeMs=ms, memoryKb=mem_kb)
    if len(out_b) > OUT_LIMIT:
        return dict(base, status='OLE', message='输出超过1MB')
    if peak >= MEM_LIMIT_MB * 1024 * 1024 * 0.98:
        return dict(base, status='MLE', message='内存超过%dMB' % MEM_LIMIT_MB)
    if rc < 0 or rc > 0x3FFFFFFF:
        return dict(base, status='RE', message='程序异常终止')
    expected = test.get('output', '')
    if not judge_equal(out, expected):
        d = dict(base, status='WA', message='输出与预期不一致', stderr=err[:2000])
        if reveal:
            d['input'] = test.get('input', '')
            d['expected'] = expected
            d['actual'] = out
            d['setupFiles'] = test.get('setupFiles') or {}
        return d
    for fn, want in (test.get('expectedFiles') or {}).items():
        fp = os.path.join(workdir, fn)
        if not os.path.exists(fp):
            d = dict(base, status='WA', message='未生成文件' + fn)
            if reveal: d['expected'] = norm(want)
            return d
        with open(fp, 'r', encoding='utf-8', errors='replace') as f:
            got = norm(f.read())
        if not judge_equal(got, want):
            d = dict(base, status='WA', message='文件' + fn + '内容与预期不一致')
            if reveal:
                d['expected'] = norm(want)
                d['actual'] = got
                d['setupFiles'] = test.get('setupFiles') or {}
            return d
    return dict(base, status='AC', message='通过')


def judge(payload):
    pid = payload.get('problemId')
    code = payload.get('code') or ''
    mode = payload.get('mode') or 'submit'
    prob = PROBLEMS.get(pid)
    if not prob:
        return {'ok': False, 'error': '题目不存在'}
    if len(code) > MAX_CODE:
        return {'ok': False, 'error': '代码过长'}
    sample = mode in ('test', 'sample')
    tests = prob.get('samples', []) if sample else prob['tests']
    workdir = tempfile.mkdtemp(prefix='c_oj_')
    try:
        exe, ce = compile_code(code, workdir)
        if not exe:
            return {'ok': True, 'mode': mode, 'status': 'CE', 'compileError': ce, 'tests': [],
                    'passed': 0, 'total': len(tests), 'score': 0, 'timeMs': 0}
        details = []
        first_bad = False
        for i, t in enumerate(tests):
            d = run_one(exe, workdir, i + 1, t, reveal=(sample or not first_bad))
            if d['status'] != 'AC' and not sample and not first_bad:
                first_bad = True
            details.append(d)
        passed = sum(1 for d in details if d['status'] == 'AC')
        order = {'WA': 0, 'TLE': 1, 'MLE': 2, 'RE': 3, 'OLE': 4, 'CE': 5, 'AC': 6}
        bad = [d for d in details if d['status'] != 'AC']
        status = 'AC' if not bad else sorted(bad, key=lambda d: order[d['status']])[0]['status']
        score = round(passed * 100 / len(tests)) if tests else 0
        return {'ok': True, 'mode': mode, 'status': status, 'tests': details,
                'passed': passed, 'total': len(tests), 'score': score,
                'timeMs': sum(d['timeMs'] for d in details),
                'maxMemoryKb': max((d['memoryKb'] for d in details), default=0)}
    finally:
        shutil.rmtree(workdir, ignore_errors=True)


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        # 根为仓库目录，使站点内 ../../../../skins/ 等相对引用可正常解析
        super().__init__(*args, directory=REPO_DIR, **kwargs)

    def translate_path(self, path):
        clean = urllib.parse.unquote(urllib.parse.urlparse(path).path)
        if clean == '/' or clean == '':
            return os.path.join(SITE_DIR, 'index.html')
        if clean.startswith('/quiz/'):
            return os.path.join(QUIZ_DIR, *clean[len('/quiz/'):].split('/'))
        if clean.startswith('/oj/'):
            return os.path.join(HERE, *clean[len('/oj/'):].split('/'))
        return super().translate_path(path)

    def end_headers(self):
        buf = getattr(self, '_headers_buffer', None) or []
        if not any(b.lower().startswith(b'cache-control:') for b in buf):
            self.send_header('Cache-Control', 'no-cache, must-revalidate')
        super().end_headers()

    def log_message(self, fmt, *args):
        sys.stderr.write('[OJ] ' + (fmt % args) + '\n')

    def _json(self, code, obj):
        raw = json.dumps(obj, ensure_ascii=False).encode('utf-8')
        self.send_response(code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(raw)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        path = urllib.parse.urlparse(self.path).path
        if path == '/api/status':
            gcc = shutil.which('gcc') is not None
            self._json(200, {'ok': True, 'gcc': gcc, 'problems': len(PROBLEMS),
                             'timeLimit': TIME_LIMIT, 'memLimit': MEM_LIMIT_MB})
            return
        super().do_GET()

    def do_POST(self):
        path = urllib.parse.urlparse(self.path).path
        if path != '/api/judge':
            self._json(404, {'ok': False, 'error': '接口不存在'})
            return
        try:
            n = int(self.headers.get('Content-Length', '0'))
        except ValueError:
            self._json(400, {'ok': False, 'error': '请求长度无效'})
            return
        if n <= 0 or n > MAX_BODY:
            self._json(413, {'ok': False, 'error': '请求体过大或为空'})
            return
        try:
            payload = json.loads(self.rfile.read(n).decode('utf-8'))
        except Exception:
            self._json(400, {'ok': False, 'error': '请求格式无效'})
            return
        try:
            res = judge(payload)
        except Exception as e:
            res = {'ok': False, 'error': '评测服务异常：' + str(e)}
        self._json(200, res)


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == '__main__':
    if shutil.which('gcc') is None:
        print('未检测到gcc，请先安装MinGW-w64或把gcc加入PATH', file=sys.stderr)
        sys.exit(1)
    print('C语言上机模拟OJ服务已启动：http://%s:%d/' % (HOST, PORT))
    print('题库入口：http://%s:%d/quiz/  (Ctrl+C停止)' % (HOST, PORT))
    try:
        Server((HOST, PORT), Handler).serve_forever()
    except KeyboardInterrupt:
        print('\n已停止')
