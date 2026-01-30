import '../api/winners/winners-api';
import { getHeader } from '../components/header/header';
import { renderPage } from './render';
import { initRouter } from './router';
import { getState, subscribe } from '../state/store';

const initApp = () => {
  document.body.prepend(getHeader());

  subscribe(renderPage);

  initRouter();

  renderPage(getState());
};

export { initApp };
