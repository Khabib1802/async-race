import styles from './edit-car.module.scss';
import { createElement, createElementOptions } from '../../utils/create-element';
import { getButton } from '../Button/button';
import type { EditCarOptions } from '../../types/types';

const getEditCar = (editCarOptions: EditCarOptions) => {
  const input = createElement(
    createElementOptions({
      tag: 'input',
      classes: [styles['edit-car__input']],
      attributes: { type: 'text', placeholder: editCarOptions.placeholder },
    })
  );

  const colorPicker = createElement(
    createElementOptions({
      tag: 'input',
      classes: [styles['edit-car__color-picker']],
      attributes: { type: 'color', value: '#ffffff' },
    })
  );

  const button = getButton({
    callback: () => void editCarOptions.editCarHandler({ name: input.value, color: colorPicker.value }),
    text: editCarOptions.buttonText,
  });

  return createElement(
    createElementOptions({
      tag: 'div',
      classes: [styles['edit-car']],
      children: [input, colorPicker, button],
    })
  );
};

export { getEditCar };
