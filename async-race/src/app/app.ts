import { getHeader } from '../components/header/header';
import { renderPage } from './render';
import { initRouter } from './router';
import { subscribe } from '../state/store';
import { loadCars } from '../controllers/garage-controller';
import { loadWinners } from '../controllers/winners-controller';

const initApp = async () => {
  document.body.prepend(getHeader());

  subscribe(renderPage);
  initRouter();

  await loadWinners();
  await loadCars();
};

export { initApp };
