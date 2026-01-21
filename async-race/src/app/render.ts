import { getPage } from './router';
import { subscribe } from './store';

import type { AppState } from '../types/types';

const main = document.createElement('main');
document.body.append(main);

const render = (state: AppState): void => main.replaceChildren(getPage(state));

subscribe(render);

export { render };
