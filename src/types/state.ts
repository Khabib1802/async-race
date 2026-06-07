import type { Car, PageCars, PageWinners, Winner } from './api';
import type { ACTION_TYPE, VIEW } from './enums';

type View = VIEW.GARAGE | VIEW.WINNERS;

type Action =
  | { type: ACTION_TYPE.SET_VIEW; view: View }
  | ({ type: ACTION_TYPE.SET_GARAGE_DATA } & PageCars)
  | ({ type: ACTION_TYPE.SET_WINNERS_DATA } & PageWinners)
  | { type: ACTION_TYPE.GO_NEXT_PAGE }
  | { type: ACTION_TYPE.GO_PREV_PAGE };

type AppState = {
  view: View;
  garagePage: number;
  winnersPage: number;
  pageCars: Car[];
  pageWinners: Winner[];
  carCount: number;
  winnersCount: number;
};

export type { View, Action, AppState };
