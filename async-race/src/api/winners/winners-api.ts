import type { Winner, WinnerParameters, PageWinners, QueryParameter } from '../../types/types';
import { BASE_URL, PATHS } from '../../constants/constants';

const getQueryParametersString = (queryParameters: QueryParameter[] = []) =>
  queryParameters.length > 0 ? `?${queryParameters.map(({ key, value }) => `${key}=${value}`).join('&')}` : '';

const getWinners = async (queryParameters: QueryParameter[] = []): Promise<PageWinners> => {
  const response = await fetch(`${BASE_URL}${PATHS.WINNERS}${getQueryParametersString(queryParameters)}`);
  const winners: Winner[] = await response.json();

  const totalCountHeader = response.headers.get('X-Total-Count');
  const totalCount = Number(totalCountHeader);

  return { winners, totalCount };
};

const getWinner = async (id: number) => {
  const response = await fetch(`${BASE_URL}${PATHS.WINNERS}/${id}`);

  return await response.json();
};

const createWinner = async (winnerParameters: WinnerParameters) => {
  const response = await fetch(`${BASE_URL}${PATHS.WINNERS}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(winnerParameters),
  });

  return await response.json();
};

const updateWinner = async (id: number, winnerParameters: WinnerParameters) => {
  const response = await fetch(`${BASE_URL}${PATHS.WINNERS}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(winnerParameters),
  });

  return await response.json();
};

const updateWinnerParameters = async (id: number, winnerParameters: Partial<WinnerParameters>) => {
  const response = await fetch(`${BASE_URL}${PATHS.WINNERS}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(winnerParameters),
  });

  return await response.json();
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
