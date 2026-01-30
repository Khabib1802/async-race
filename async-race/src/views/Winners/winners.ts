import { getContainer } from '../../components/Container/container';
import type { AppState } from '../../types/state';
import { createElement, createElementOptions } from '../../utils/create-element';

const getWinnersView = (state: AppState): HTMLDivElement => {
  const title = createElement(
    createElementOptions({
      tag: 'h1',
      text: `Winners (${state.winnersCount})`,
    })
  );

  const paragraph = createElement(
    createElementOptions({
      tag: 'p',
      text: `Page: #${state.winnersPage}`,
    })
  );

  const container = getContainer(title, paragraph);

  const winnersSection = createElement(
    createElementOptions({
      tag: 'div',
      children: [container],
    })
  );

  return winnersSection;
};

export { getWinnersView };
