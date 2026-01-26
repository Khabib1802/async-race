import type { Car, CarParameters, PageCars, QueryParameter } from '../../types/types';
import { BASE_URL, PATHS } from '../../constants/constants';

const getQueryParametersString = (queryParameters: QueryParameter[] = []) =>
  queryParameters.length > 0 ? `?${queryParameters.map(({ key, value }) => `${key}=${value}`).join('&')}` : '';

const getCars = async (queryParameters: QueryParameter[] = []): Promise<PageCars> => {
  const response = await fetch(`${BASE_URL}${PATHS.GARAGE}${getQueryParametersString(queryParameters)}`);
  const cars: Car[] = await response.json();

  const totalCountHeader = response.headers.get('X-Total-Count');
  const totalCount = Number(totalCountHeader);

  return { cars, totalCount };
};

const getCar = async (id: number) => {
  const response = await fetch(`${BASE_URL}${PATHS.GARAGE}/${id}`);

  return await response.json();
};

const createCar = async (carParameters: CarParameters) => {
  const response = await fetch(`${BASE_URL}${PATHS.GARAGE}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(carParameters),
  });

  return await response.json();
};

const updateCar = async (id: number, carParameters: CarParameters) => {
  const response = await fetch(`${BASE_URL}${PATHS.GARAGE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(carParameters),
  });

  return await response.json();
};

const updateCarParameters = async (id: number, carParameters: Partial<CarParameters>) => {
  const response = await fetch(`${BASE_URL}${PATHS.GARAGE}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(carParameters),
  });

  return await response.json();
};

const deleteCar = async (id: number): Promise<void> => {
  await fetch(`${BASE_URL}${PATHS.GARAGE}/${id}`, {
    method: 'DELETE',
  });
};

export { getQueryParametersString, getCar, getCars, createCar, updateCar, updateCarParameters, deleteCar };
