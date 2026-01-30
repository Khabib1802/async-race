import { getPage } from './router';
import type { AppState } from '../types/types';
import { getHeader } from '../components/Header/header';

const renderPage = (state: AppState): void => {
  document.body.replaceChildren(getHeader(), getPage(state));
};

export { renderPage };
