import { appState } from './state';
import { reducer } from './reducer';
import type { AppState, Action } from '../types/types';

type Listener = (state: AppState) => void;

let currentState = appState;
const listeners: Listener[] = [];

const getState = (): AppState => currentState;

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
