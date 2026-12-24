/* 持久化层：全部用户数据只落在这一个localStorage key里。 */
import { SITE } from '../config.js';

const LSKEY = SITE.id + '.v1';
let store = {progress: {}, wrong: {}, fav: {}, scores: {}, streak: {}, theme: null};
try {
  const raw = localStorage.getItem(LSKEY);
  if (raw) store = Object.assign(store, JSON.parse(raw));
} catch (e) {}
if (!store.scores || typeof store.scores !== 'object') store.scores = {};
if (!store.streak || typeof store.streak !== 'object') store.streak = {};

function persist() {
  try {
    localStorage.setItem(LSKEY, JSON.stringify(store));
  } catch (e) {}
}

export {LSKEY, store, persist};
