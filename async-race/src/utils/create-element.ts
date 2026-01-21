import type { ElementOptions } from '../types/types';

const createElement = <T extends keyof HTMLElementTagNameMap>(
  elementOptions: ElementOptions<T>
): HTMLElementTagNameMap[T] => {
  const { tag, text = '', classes = [], attributes = {}, children = [], eventHandlers = {} } = elementOptions;

  const element = document.createElement(tag);
  element.textContent = text;
  if (classes.length > 0) {
    element.classList.add(...classes);
  }

  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }

  for (const child of children) {
    element.append(child);
  }

  for (const [event, eventHandler] of Object.entries(eventHandlers)) {
    element.addEventListener(event, eventHandler);
  }

  return element;
};

const createElementOptions = <T extends keyof HTMLElementTagNameMap>(options: ElementOptions<T>): ElementOptions<T> =>
  options;

export { createElement, createElementOptions };
