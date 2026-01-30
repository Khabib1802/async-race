import { getWinners } from '../api/winners/winners-api';
import { dispatch, getState } from '../state/store';
import { PAGE_WINNERS_LIMIT } from '../constants/constants';
import { ACTION_TYPE } from '../types/enums';

const getPageWinners = async () =>
  await getWinners([
    { key: '_page', value: getState().winnersPage },
    { key: '_limit', value: PAGE_WINNERS_LIMIT },
  ]);

const loadWinners = async () => {
  const { winners, totalCount } = await getPageWinners();
  dispatch({ type: ACTION_TYPE.SET_WINNERS_DATA, winners, totalCount });
};

export { loadWinners };
