/* 视图路由：按 state.view 决定渲染哪个页面。所有界面刷新都从这里进出。 */
import { state } from '../core/state.js';
import { viewHome } from './home.js';
import { renderQuiz } from './quiz.js';
import { viewResult } from './result.js';
import { viewList } from './list.js';
import { viewExam } from './exam.js';

function rerender() {
  if (state.view === 'quiz' && state.session) renderQuiz();
  else if (state.view === 'result') viewResult();
  else if (state.view === 'wrong' || state.view === 'fav') viewList(state.view);
  else if (state.view === 'exam') viewExam();
  else viewHome();
}

export { rerender };
