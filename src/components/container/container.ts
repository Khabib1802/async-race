import styles from './container.module.scss';
import { createElement, createElementOptions } from '../../utils/create-element';

const getContainer = (...children: HTMLElement[]): HTMLDivElement =>
  createElement(
    createElementOptions({
      tag: 'div',
      classes: [styles.container],
      children,
    })
  );
export { getContainer };
