import styles from './pagination.module.scss';
import { getButton } from '../Button/button';
import { createElement, createElementOptions } from '../../utils/create-element';

const getPagination = (handleBackButton: () => void, handleNextButton: () => void) => {
  const backButton = getButton({ callback: handleBackButton, text: '← Back', classes: [styles['pagination__button']] });
  const nextButton = getButton({ callback: handleNextButton, text: 'Next →', classes: [styles['pagination__button']] });

  return createElement(
    createElementOptions({
      tag: 'div',
      classes: [styles['pagination']],
      children: [backButton, nextButton],
    })
  );
};

export { getPagination };
