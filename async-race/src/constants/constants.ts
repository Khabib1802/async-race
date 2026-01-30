import { VIEW } from '../types/enums';

const BASE_URL = 'http://127.0.0.1:3000';

const PATHS = {
  GARAGE: `/${VIEW.GARAGE}`,
  WINNERS: `/${VIEW.WINNERS}`,
};

const QUERY_KEYS = {
  PAGE: '_page',
  LIMIT: '_limit',
};

const PAGE_CARS_LIMIT = 7;
const PAGE_WINNERS_LIMIT = 10;

const MAX_COLOR_VALUE = Number.parseInt('ffffff', 16);

const GENERATED_CARS_COUNT = 100;

const CAR_BRANDS = ['Tesla', 'Mercedes', 'BMW', 'Audi', 'Toyota', 'Honda', 'Ford', 'Chevrolet', 'Nissan', 'Kia'];
const CAR_MODELS = ['Model S', 'GLC', 'X5', 'A4', 'Camry', 'Civic', 'F-150', 'Corvette', 'Sentra', 'Sportage'];

export {
  PATHS,
  BASE_URL,
  PAGE_CARS_LIMIT,
  PAGE_WINNERS_LIMIT,
  MAX_COLOR_VALUE,
  GENERATED_CARS_COUNT,
  CAR_BRANDS,
  CAR_MODELS,
  QUERY_KEYS,
};
