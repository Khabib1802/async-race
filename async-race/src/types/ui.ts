import type { CarParameters } from './api';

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

export type { ElementOptions, ButtonOptions, EditCarOptions };
