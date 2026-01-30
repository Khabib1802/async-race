import styles from './navigation.module.scss';
import { createElement, createElementOptions } from '../../utils/create-element';
import { PATHS } from '../../constants/constants';
import { navigateTo } from '../../app/router';
import { VIEW } from '../../types/enums';
import { getState } from '../../state/store';

const getNavLinkItem = (text: string, navigateToView: VIEW, href: string): HTMLLIElement => {
  let linkClasses = [styles.nav__link];

  linkClasses = getState().view === navigateToView ? [...linkClasses, styles.active] : linkClasses;

  const linkOptions = createElementOptions({
    tag: 'a',
    text,
    classes: linkClasses,
    attributes: { href },
    eventHandlers: {
      click: (event) => {
        event.preventDefault();
        navigateTo(navigateToView, href);
      },
    },
  });

  const link = createElement(linkOptions);

  return createElement(
    createElementOptions({
      tag: 'li',
      children: [link],
    })
  );
};

const getNav = (): HTMLElement => {
  const garageLinkItem = getNavLinkItem('Garage', VIEW.GARAGE, PATHS.GARAGE);
  const winnersLinkItem = getNavLinkItem('Winners', VIEW.WINNERS, PATHS.WINNERS);

  const navList = createElement(
    createElementOptions({
      tag: 'ul',
      classes: [styles.nav__list],
      children: [garageLinkItem, winnersLinkItem],
    })
  );

  return createElement(
    createElementOptions({
      tag: 'nav',
      classes: [styles.nav],
      children: [navList],
    })
  );
};

export { getNav };
