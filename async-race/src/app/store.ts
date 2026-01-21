import { appState } from './state';

import type { AppState, Action } from '../types/types';
import { ACTION_TYPE } from '../types/enums';

type Listener = (state: AppState) => void;

let currentState = appState;
const listeners: Listener[] = [];

const getState = (): AppState => currentState;

const reducer = (currentState: AppState, action: Action): AppState => {
  let newState: AppState;
  switch (action.type) {
    case ACTION_TYPE.SET_VIEW: {
      newState = { ...currentState, view: action.view };
      break;
    }
    default: {
      newState = currentState;
    }
  }
  return newState;
};

const dispatch = (action: Action): void => {
  currentState = reducer(currentState, action);

  for (const listener of listeners) {
    listener(currentState);
  }
};

const subscribe = (listener: Listener): void => {
  listeners.push(listener);
};

export { getState, dispatch, subscribe };
