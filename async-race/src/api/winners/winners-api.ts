import type { Winner, WinnerParameters, PageWinners, QueryParameter } from '../../types/api';
import { BASE_URL, PATHS } from '../../constants/constants';

const isWinner = (data: unknown): data is Winner =>
  typeof data === 'object' && data !== null && 'id' in data && 'wins' in data && 'time' in data;

const getQueryParametersString = (queryParameters: QueryParameter[] = []) =>
  queryParameters.length > 0 ? `?${queryParameters.map(({ key, value }) => `${key}=${value}`).join('&')}` : '';

const getWinners = async (queryParameters: QueryParameter[] = []): Promise<PageWinners> => {
  const response = await fetch(`${BASE_URL}${PATHS.WINNERS}${getQueryParametersString(queryParameters)}`);
  const data: unknown = await response.json();
  if (Array.isArray(data) && data.every((element) => isWinner(element))) {
    const winners: Winner[] = data;

    const totalCountHeader = response.headers.get('X-Total-Count');
    const totalCount = Number(totalCountHeader);

    return { winners, totalCount };
  }

  throw new Error('invalid data from server');
};

const getWinner = async (id: number) => {
  const response = await fetch(`${BASE_URL}${PATHS.WINNERS}/${id}`);

  const data: unknown = await response.json();
  if (isWinner(data)) {
    return data;
  }
};

const createWinner = async (winnerParameters: WinnerParameters) => {
  const response = await fetch(`${BASE_URL}${PATHS.WINNERS}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(winnerParameters),
  });

  const data: unknown = await response.json();
  if (isWinner(data)) {
    return data;
  }
};

const updateWinner = async (id: number, winnerParameters: WinnerParameters) => {
  const response = await fetch(`${BASE_URL}${PATHS.WINNERS}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(winnerParameters),
  });

  const data: unknown = await response.json();
  if (isWinner(data)) {
    return data;
  }
};

const updateWinnerParameters = async (id: number, winnerParameters: Partial<WinnerParameters>) => {
  const response = await fetch(`${BASE_URL}${PATHS.WINNERS}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(winnerParameters),
  });

  const data: unknown = await response.json();
  if (isWinner(data)) {
    return data;
  }
};

const deleteWinner = async (id: number): Promise<void> => {
  await fetch(`${BASE_URL}${PATHS.WINNERS}/${id}`, {
    method: 'DELETE',
  });
};

export {
  getQueryParametersString,
  getWinner,
  getWinners,
  createWinner,
  updateWinner,
  updateWinnerParameters,
  deleteWinner,
};
