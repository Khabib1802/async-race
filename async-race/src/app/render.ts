import { getPage } from './router';
import { subscribe } from './store';

import type { AppState } from '../types/types';
import { getHeader } from '../components/header/header';

// const main = document.createElement('main');
// document.body.append(main);

const renderPage = (state: AppState): void => {
  document.body.replaceChildren(getHeader(), getPage(state));
};

subscribe(renderPage);

export { renderPage };
