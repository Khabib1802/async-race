import styles from './garage.module.scss';
import { getState } from '../../state/store';
import { getRaceTrack } from '../../components/Race-track/race-track';
import { createElement, createElementOptions } from '../../utils/create-element';
import { getEditCar } from '../../components/Edit-car/edit-car';
import { getPagination } from '../../components/Pagination/pagination';
import { getButton } from '../../components/Button/button';
import { getContainer } from '../../components/Container/container';
import {
  createCarHandler,
  nextButtonHandler,
  backButtonHandler,
  generateRandomCars,
  handleDeleteCar,
  handleSelectCar,
} from '../../controllers/garage-controller';
import type { AppState } from '../../types/state';
import type { EditCarOptions } from '../../types/ui';

const getGarageInfo = (state: AppState) => {
  const garageTotal = createElement(
    createElementOptions({
      tag: 'p',
      text: `Total cars: ${state.carCount}`,
    })
  );

  const garageCurrentPage = createElement(
    createElementOptions({
      tag: 'p',
      text: `Current page: ${state.garagePage}`,
    })
  );

  return createElement(
    createElementOptions({
      tag: 'div',
      classes: [styles['garage__info']],
      children: [garageTotal, garageCurrentPage],
    })
  );
};

const getGarageHeader = (state: AppState) => {
  const title = createElement(
    createElementOptions({
      tag: 'h1',
      classes: [styles['garage__title']],
      text: 'Garage',
    })
  );

  return createElement(
    createElementOptions({
      tag: 'header',
      classes: [styles['garage__header']],
      children: [title, getGarageInfo(state)],
    })
  );
};

const getGarageEditPanel = () => {
  type EditCarOptionsKeys = 'createCar' | 'updateCar';

  const editCarOptions: Record<EditCarOptionsKeys, EditCarOptions> = {
    createCar: {
      editCarHandler: createCarHandler,
      placeholder: 'Enter car name...',
      buttonText: 'Create',
    },

    updateCar: {
      editCarHandler: createCarHandler,
      placeholder: 'Select car',
      buttonText: 'Update',
    },
  };

  const createCar = getEditCar(editCarOptions.createCar);
  const updateCar = getEditCar(editCarOptions.updateCar);

  return createElement(
    createElementOptions({
      tag: 'div',
      classes: [styles['garage__edit-panel']],
      children: [createCar, updateCar],
    })
  );
};

const getGarageDrivePanel = () => {
  const raceButton = getButton({ callback: () => {}, text: 'Race' });
  const resetButton = getButton({ callback: () => {}, text: 'Reset' });
  const generateButton = getButton({ callback: () => void generateRandomCars(), text: 'Generate' });

  return createElement(
    createElementOptions({
      tag: 'div',
      classes: [styles['garage__drive-panel']],
      children: [raceButton, resetButton, generateButton],
    })
  );
};

const getGarageControls = () => {
  const pagination = getPagination(
    () => void backButtonHandler(),
    () => void nextButtonHandler()
  );

  return createElement(
    createElementOptions({
      tag: 'div',
      classes: [styles['garage__controls']],
      children: [getGarageDrivePanel(), pagination],
    })
  );
};

const getGarageRaceContainer = () => {
  const cars = getState().pageCars;

  const raceTracks = cars.map((car) =>
    getRaceTrack(
      car,
      () => void handleDeleteCar(car.id),
      () => void handleSelectCar(car.id)
    )
  );

  return createElement(
    createElementOptions({
      tag: 'div',
      classes: [styles['garage__race-container']],
      children: [...raceTracks],
    })
  );
};

const getGarageView = (state: AppState): HTMLElement =>
  createElement(
    createElementOptions({
      tag: 'section',
      classes: [styles['garage']],
      children: [
        getContainer(getGarageHeader(state), getGarageEditPanel(), getGarageControls()),
        getGarageRaceContainer(),
      ],
    })
  );

export { getGarageView };
