import styles from './container.module.scss';
import { createElement, createElementOptions } from '../../utils/create-element';

const getContainer = (...children: HTMLElement[]): HTMLDivElement => {
  return createElement(
    createElementOptions({
      tag: 'div',
      classes: [styles.container],
      children,
    })
  );
};

export { getContainer };
