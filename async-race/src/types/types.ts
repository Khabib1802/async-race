import { VIEW } from './enums';
import { ACTION_TYPE } from './enums';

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

interface Winner {
  wins: number;
  time: number;
  id: number;
}

type WinnerParameters = Omit<Winner, 'id'>;

type PageWinners = {
  winners: Winner[];
  totalCount: number;
};

interface Car {
  name: string;
  color: string;
  id: number;
}

type CarParameters = Omit<Car, 'id'>;

type QueryParameter = {
  key: string;
  value: string | number | boolean;
};

type PageCars = {
  cars: Car[];
  totalCount: number;
};

type ButtonOptions = {
  callback: (event?: Event) => void;
  text: string;
  classes?: string[];
};

type EditCarOptions = {
  editCarHandler: (carParameters: CarParameters) => Promise<void>;
  placeholder: string;
  buttonText: string;
};

export type {
  Action,
  AppState,
  View,
  ElementOptions,
  QueryParameter,
  Car,
  CarParameters,
  PageCars,
  Winner,
  WinnerParameters,
  PageWinners,
  ButtonOptions,
  EditCarOptions,
};
