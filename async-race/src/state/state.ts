import type { AppState } from '../types/types';
import { VIEW } from '../types/enums';

const appState: AppState = {
  view: VIEW.GARAGE,
  garagePage: 1,
  winnersPage: 1,
  pageCars: [],
  carCount: 0,
  pageWinners: [],
  winnersCount: 0,
};

export { appState };
