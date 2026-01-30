import styles from './header.module.scss';
import { PATHS } from '../../constants/constants';
import { createElement, createElementOptions } from '../../utils/create-element';
import { getNav } from '../Navigation/navigation';
import { getContainer } from '../Container/container';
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

const getHeaderRow = (currentView: VIEW): HTMLDivElement =>
  createElement(
    createElementOptions({
      tag: 'div',
      classes: [styles.header__row],
      children: [getNav(currentView), getLogo()],
    })
  );

const getHeader = (currentView: VIEW): HTMLElement =>
  createElement(
    createElementOptions({
      tag: 'header',
      classes: [styles.header],
      children: [getContainer(getHeaderRow(currentView))],
    })
  );

export { getHeader };
