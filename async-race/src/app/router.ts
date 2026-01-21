import { getGarageView } from '../views/Garage/garage';
import { getWinnersView } from '../views/Winners/winners';
import { dispatch } from './store.js';

import { PATHS } from '../constants/constants.js';
import { ACTION_TYPE, VIEW } from '../types/enums.js';
import type { AppState, View } from '../types/types.js';

const getPathName = (): string => window.location.pathname;

const getPage = (state: AppState): HTMLElement => {
  console.log(state.view);
  return state.view === VIEW.GARAGE ? getGarageView(state) : getWinnersView(state);
};

const handleLocation = (): void => {
  const view = getPathName() === PATHS.WINNERS ? VIEW.WINNERS : VIEW.GARAGE;

  dispatch({ type: ACTION_TYPE.SET_VIEW, view });
};

const initRouter = (): void => {
  window.addEventListener('popstate', handleLocation);

  handleLocation();
};

const navigateTo = (view: View, url: string, title: string = ''): void => {
  if (getPathName() === url) {
    history.replaceState({ view }, title, url);
  } else {
    history.pushState({ view }, title, url);
  }
  handleLocation();
};

export { getPage, initRouter, navigateTo };
