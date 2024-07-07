import React, {
	createContext,
	type PropsWithChildren,
	useContext,
} from 'react';
import { defaultVita, type Vita } from '~/types/Schema';

export interface VitaEditorContextValue {
	vita: Vita;
	setVita: React.Dispatch<React.SetStateAction<Vita>>;
	isChanged: boolean;
}

export const VitaEditorContext = createContext<VitaEditorContextValue>({
	vita: defaultVita,
	setVita: () => {
		throw new Error('EditorContext not initialized');
	},
	isChanged: false,
});

export const useVitaEditor = () => {
	const context = useContext(VitaEditorContext);
	if (!context) {
		throw new Error(
			'useEditorContext must be used within an EditorContextProvider',
		);
	}
	return context;
};

export const VitaEditorContextProvider: React.FC<PropsWithChildren> = ({
	children,
}) => {
	const [vita, setVita] = React.useState(defaultVita);
	const [isChanged, setIsChanged] = React.useState(false);

	const handleSetVita = React.useCallback<
		React.Dispatch<React.SetStateAction<Vita>>
	>((nextVita) => {
		setVita(nextVita);
		setIsChanged(true);
	}, []);

	return (
		<VitaEditorContext.Provider
			value={{ vita, setVita: handleSetVita, isChanged }}
		>
			{children}
		</VitaEditorContext.Provider>
	);
};
