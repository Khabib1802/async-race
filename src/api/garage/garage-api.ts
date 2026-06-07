import { BASE_URL, PATHS } from '../../constants/constants';
import type { Car, CarParameters, QueryParameter } from '../../types/api';

const isCar = (data: unknown): data is Car =>
  typeof data === 'object' && data !== null && 'id' in data && 'name' in data && 'color' in data;

const getQueryParametersString = (queryParameters: QueryParameter[] = []) =>
  queryParameters.length > 0 ? `?${queryParameters.map(({ key, value }) => `${key}=${value}`).join('&')}` : '';

const getCars = async (queryParameters: QueryParameter[] = []) => {
  const response = await fetch(`${BASE_URL}${PATHS.GARAGE}${getQueryParametersString(queryParameters)}`);
  const data: unknown = await response.json();
  if (Array.isArray(data) && data.every((element) => isCar(element))) {
    const cars: Car[] = data;
    const totalCountHeader = response.headers.get('X-Total-Count');
    const totalCount = Number(totalCountHeader);
    return { cars, totalCount };
  }

  throw new Error('Invalid data from server');
};

const getCar = async (id: number) => {
  const response = await fetch(`${BASE_URL}${PATHS.GARAGE}/${id}`);

  const data: unknown = await response.json();
  if (isCar(data)) {
    return data;
  }
};

const createCar = async (carParameters: CarParameters) => {
  const response = await fetch(`${BASE_URL}${PATHS.GARAGE}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(carParameters),
  });

  const data: unknown = await response.json();
  if (isCar(data)) {
    return data;
  }
};

const updateCar = async (id: number, carParameters: CarParameters) => {
  const response = await fetch(`${BASE_URL}${PATHS.GARAGE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(carParameters),
  });

  const data: unknown = await response.json();
  if (isCar(data)) {
    return data;
  }
};

const updateCarParameters = async (id: number, carParameters: Partial<CarParameters>) => {
  const response = await fetch(`${BASE_URL}${PATHS.GARAGE}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(carParameters),
  });

  const data: unknown = await response.json();
  if (isCar(data)) {
    return data;
  }
};

const deleteCar = async (id: number): Promise<void> => {
  await fetch(`${BASE_URL}${PATHS.GARAGE}/${id}`, {
    method: 'DELETE',
  });
};

export { getQueryParametersString, getCar, getCars, createCar, updateCar, updateCarParameters, deleteCar };
