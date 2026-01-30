import { getCars, createCar, deleteCar, getCar } from '../api/garage/garage-api';
import { dispatch, getState } from '../state/store';
import { GENERATED_CARS_COUNT, PAGE_CARS_LIMIT } from '../constants/constants';
import { ACTION_TYPE } from '../types/enums';
import type { CarParameters } from '../types/types';
import { generateCarColor, generateCarName } from '../utils/car-generator';

const getPageCars = async () => {
  return await getCars([
    { key: '_page', value: getState().garagePage },
    { key: '_limit', value: PAGE_CARS_LIMIT },
  ]);
};

const loadCars = async () => {
  const { cars, totalCount } = await getPageCars();
  dispatch({ type: ACTION_TYPE.SET_GARAGE_DATA, cars, totalCount });
};

const createCarHandler = async (carParameters: CarParameters) => {
  await createCar(carParameters);
  await loadCars();
};

const deleteCarHandler = async (id: number) => {
  await deleteCar(id);
  await loadCars();
};

const selectCarHandler = async (id: number) => {
  await getCar(id);
};

const nextButtonHandler = async () => {
  dispatch({ type: ACTION_TYPE.GO_NEXT_PAGE });
  await loadCars();
};

const backButtonHandler = async () => {
  dispatch({ type: ACTION_TYPE.GO_PREV_PAGE });
  await loadCars();
};

const generateRandomCars = async (count: number = GENERATED_CARS_COUNT) => {
  const promises = [];
  for (let index = 0; index < count; index++) {
    const carParameters: CarParameters = {
      name: generateCarName(),
      color: generateCarColor(),
    };
    promises.push(createCar(carParameters));
  }

  await Promise.all(promises);
  await loadCars();
};

export {
  loadCars,
  createCarHandler,
  deleteCarHandler,
  selectCarHandler,
  nextButtonHandler,
  backButtonHandler,
  generateRandomCars,
};
