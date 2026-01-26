import styles from './button.module.scss';
import { createElement, createElementOptions } from '../../utils/create-element';
import type { ButtonOptions } from '../../types/types';

const getButton = (buttonOptions: ButtonOptions) => {
  const classes = buttonOptions.classes ?? [];
  return createElement(
    createElementOptions({
      tag: 'button',
      text: buttonOptions.text,
      classes: [styles.button, ...classes],
      eventHandlers: { click: buttonOptions.callback },
    })
  );
};

export { getButton };
