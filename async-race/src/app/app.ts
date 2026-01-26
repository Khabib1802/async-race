import '../api/winners/winners-api';
import { getHeader } from '../components/Header/header';
import { renderPage } from './render';
import { initRouter } from './router';
import { getState } from './store';

const initApp = () => {
  document.body.prepend(getHeader());

  void initRouter();

  renderPage(getState());
};

export { initApp };
