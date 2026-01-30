import '../api/winners/winners-api';
import { getHeader } from '../components/header/header';
import { renderPage } from './render';
import { initRouter } from './router';
import { getState } from '../state/store';

const initApp = () => {
  document.body.prepend(getHeader());

  void initRouter();

  renderPage(getState());
};

export { initApp };
