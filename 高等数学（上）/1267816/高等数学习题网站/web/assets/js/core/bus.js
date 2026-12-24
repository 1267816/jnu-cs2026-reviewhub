/* 极简事件总线：领域层不改 UI，只广播事件；main.js 负责把事件接到视图上。
   这样domain/与ui/之间是单向依赖，不会互相import成环。 */
const handlers = new Map();

export function on(evt, fn){
  if(!handlers.has(evt)) handlers.set(evt, []);
  handlers.get(evt).push(fn);
}

export function emit(evt, payload){
  const list = handlers.get(evt);
  if(!list) return;
  list.forEach(fn=>fn(payload));
}
