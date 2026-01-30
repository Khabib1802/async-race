import { renderBody } from './render';
import { initRouter } from './router';
import { subscribe } from '../state/store';
import { loadCars } from '../controllers/garage-controller';
import { loadWinners } from '../controllers/winners-controller';

const initApp = async () => {
  subscribe(renderBody);
  initRouter();

  await loadWinners();
  await loadCars();
};

export { initApp };
