import type { Action, AppState } from '../types/types';
import { ACTION_TYPE } from '../types/enums';
import { PAGE_CARS_LIMIT } from '../constants/constants';

const reducer = (currentState: AppState, action: Action): AppState => {
  let newState: AppState;

  switch (action.type) {
    case ACTION_TYPE.SET_VIEW: {
      newState = { ...currentState, view: action.view };
      break;
    }

    case ACTION_TYPE.SET_GARAGE_DATA: {
      newState = { ...currentState, pageCars: action.cars, carCount: action.totalCount };
      break;
    }

    case ACTION_TYPE.SET_WINNERS_DATA: {
      newState = { ...currentState, pageWinners: action.winners, winnersCount: action.totalCount };
      break;
    }

    case ACTION_TYPE.GO_NEXT_PAGE: {
      const currentPage = currentState.garagePage;
      const totalCars = currentState.carCount;
      const totalPages = Math.ceil(totalCars / PAGE_CARS_LIMIT);
      newState = currentPage < totalPages ? { ...currentState, garagePage: currentPage + 1 } : currentState;
      break;
    }

    case ACTION_TYPE.GO_PREV_PAGE: {
      const currentPage = currentState.garagePage;
      newState = currentPage > 1 ? { ...currentState, garagePage: currentPage - 1 } : currentState;
      break;
    }

    default: {
      newState = currentState;
    }
  }
  return newState;
};

export { reducer };
