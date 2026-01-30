import { getPage } from './router';
import type { AppState } from '../types/state';
import { getHeader } from '../components/Header/header';

const renderBody = (state: AppState): void => {
  const main = document.createElement('main');
  main.replaceChildren(getPage(state));
  document.body.replaceChildren(getHeader(state.view), main);
};

export { renderBody };
