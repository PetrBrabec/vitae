import '~/global.css';

import { type FC, lazy, Suspense } from 'react';
import { Route, Switch } from 'wouter';
import { VitaContext } from './data/VitaContext';
import { defaultVita } from './types/Schema';

export const App: FC = () => (
	<Suspense>
		<VitaContext.Provider value={defaultVita}>
			<Switch>
				<Route path='/' component={lazy(() => import('~/pages/home'))} />
				<Route
					path='/editor'
					component={lazy(() => import('~/pages/editor'))}
				/>
				<Route
					path='/schema'
					component={lazy(() => import('~/pages/schema'))}
				/>
			</Switch>
		</VitaContext.Provider>
	</Suspense>
);
