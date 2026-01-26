import { VIEW } from '../types/enums';

const BASE_URL = 'http://127.0.0.1:3000';

const PATHS = {
  GARAGE: `/${VIEW.GARAGE}`,
  WINNERS: `/${VIEW.WINNERS}`,
};

const PAGE_CARS_LIMIT = 7;
const PAGE_WINNERS_LIMIT = 10;

const MAX_COLOR_VALUE = Number.parseInt('ffffff', 16);

const GENERATED_CARS_COUNT = 100;

export { PATHS, BASE_URL, PAGE_CARS_LIMIT, PAGE_WINNERS_LIMIT, MAX_COLOR_VALUE, GENERATED_CARS_COUNT };
