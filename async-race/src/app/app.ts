import { getHeader } from '../components/header/header';
import { renderPage } from './render';
import { initRouter } from './router';
import { appState } from './state';

const initApp = () => {
  document.body.prepend(getHeader());

  initRouter();

  renderPage(appState);
};

export { initApp };
