import { getWinners } from '../api/winners/winners-api';
import { dispatch, getState } from '../state/store';
import { PAGE_WINNERS_LIMIT } from '../constants/constants';
import { ACTION_TYPE } from '../types/enums';

const pageWinners = await getWinners([
  { key: '_page', value: getState().winnersPage },
  { key: '_limit', value: PAGE_WINNERS_LIMIT },
]);

const loadWinners = () => {
  const { winners, totalCount } = pageWinners;
  dispatch({ type: ACTION_TYPE.SET_WINNERS_DATA, winners, totalCount });
};

export { loadWinners };
