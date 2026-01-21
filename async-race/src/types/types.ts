import { VIEW } from './enums';
import { ACTION_TYPE } from './enums';

type View = VIEW.GARAGE | VIEW.WINNERS;

type Action = {
  type: ACTION_TYPE.SET_VIEW;
  view: View;
};

type AppState = {
  view: View;
  garagePage: number;
  winnersPage: number;
};

type Attributes = Record<string, string>;
type EventHandlers = Record<string, EventListener>;

type ElementOptions<T extends keyof HTMLElementTagNameMap> = {
  tag: T;
  text?: string;
  classes?: string[];
  attributes?: Attributes;
  children?: HTMLElement[];
  eventHandlers?: EventHandlers;
};

export type { Action, AppState, View, ElementOptions };
