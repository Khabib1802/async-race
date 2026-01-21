import { getHeader } from '../components/header/header';
import { render } from './render';
import { initRouter } from './router';
import { appState } from './state';

const initApp = () => {
  document.body.prepend(getHeader());

  initRouter();

  render(appState);
};

export { initApp };
