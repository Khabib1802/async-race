import styles from './header.module.scss';
import { PATHS } from '../../constants/constants';
import { createElement, createElementOptions } from '../../utils/create-element';
import { getNav } from '../nav/nav';
import { getContainer } from '../container/container';
import { navigateTo } from '../../app/router';
import { VIEW } from '../../types/enums';

const getLogo = (): HTMLAnchorElement => {
  const href = PATHS.GARAGE;
  return createElement(
    createElementOptions({
      tag: 'a',
      text: 'Async-Race',
      classes: [styles.logo],
      attributes: { href },
      eventHandlers: {
        click: (event) => {
          event.preventDefault();
          navigateTo(VIEW.GARAGE, href);
        },
      },
    })
  );
};

const getHeaderRow = (): HTMLDivElement => {
  const logo = getLogo();
  const nav = getNav();

  return createElement(
    createElementOptions({
      tag: 'div',
      classes: [styles.header__row],
      children: [nav, logo],
    })
  );
};

const getHeader = (): HTMLElement => {
  const container = getContainer(getHeaderRow());

  return createElement(
    createElementOptions({
      tag: 'header',
      classes: [styles.header],
      children: [container],
    })
  );
};

export { getHeader };
