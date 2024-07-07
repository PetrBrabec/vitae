import {
	ActionIcon,
	Box,
	HoverCard,
	rem,
	Stack,
	TextInput,
	Title,
	useMantineTheme,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
	IconEdit,
	IconEditOff,
	IconRowRemove,
	IconTrash,
} from '@tabler/icons-react';
import * as React from 'react';
import { useVita } from '~/data/useVita';
import { TextEditor } from '../TextEditor/TextEditor';
import type { VitaSection } from '~/types/Schema';
import styles from './VitaSectionEditWrapper.module.css';
import { useVitaEditor } from '~/data/VitaEditorContext';

export const VitaSectionEditor: React.FC<{
	vitaSection: VitaSection;
	onChange: React.Dispatch<React.SetStateAction<VitaSection>>;
}> = ({ vitaSection, onChange }) => {
	const theme = useMantineTheme();

	const handleTitleChange = React.useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			onChange((prev) => ({ ...prev, title: e.target.value }));
		},
		[onChange],
	);

	const handleContentChange = React.useCallback(
		(value: string) => {
			onChange((prev) => ({ ...prev, content: value }));
		},
		[onChange],
	);

	return (
		<Box>
			<TextInput
				mb='md'
				contentEditable
				onChange={handleTitleChange}
				value={vitaSection.title}
				autoFocus
				styles={{
					input: {
						fontWeight: 700,
						fontSize: theme.headings.sizes.h2.fontSize,
						borderTopWidth: 0,
						borderLeftWidth: 0,
						borderRightWidth: 0,
						borderRadius: 0,
						paddingLeft: 0,
						paddingBottom: rem(5),
						paddingTop: rem(1),
						height: rem(40),
						backgroundColor: 'transparent',
					},
				}}
			/>
			<TextEditor
				value={vitaSection.content}
				onChange={handleContentChange}
				placeholder='Content of the section...'
			/>
		</Box>
	);
};

export interface VitaSectionEditWrapperProps extends React.PropsWithChildren {
	id: string;
}

export const VitaSectionEditWrapper: React.FC<VitaSectionEditWrapperProps> = ({
	id,
	children,
}) => {
	const { vita, setVita } = useVitaEditor();

	const initialVitaSection = React.useMemo(() => {
		const s = vita.vitaSections.find((s) => s.id === id);
		if (!s) {
			throw new Error(`Vita section with id ${id} not found`);
		}
		return s;
	}, [id, vita.vitaSections]);

	const [vitaSection, setVitaSection] = React.useState(initialVitaSection);

	const [editing, { toggle }] = useDisclosure(
		vitaSection.content.length === 0,
		{
			onOpen: () => setVitaSection(initialVitaSection),
			onClose: () => {
				setVita((prev) => ({
					...prev,
					vitaSections: prev.vitaSections.map((s) =>
						s.id === id ? vitaSection : s,
					),
				}));
			},
		},
	);

	const handleRemoveSection = React.useCallback(
		(sectionId: string) => {
			setVita((prev) => ({
				...prev,
				vitaSections: prev.vitaSections.filter((s) => s.id !== sectionId),
			}));
		},
		[setVita],
	);

	return (
		<>
			<HoverCard
				width={38}
				position='left-start'
				keepMounted
				withinPortal={false}
				offset={{
					mainAxis: -60,
				}}
			>
				<HoverCard.Target>
					<Box pl={rem(75)} ml={rem(-75)}>
						{editing ? (
							<VitaSectionEditor
								vitaSection={vitaSection}
								onChange={setVitaSection}
							/>
						) : (
							children
						)}
					</Box>
				</HoverCard.Target>

				<HoverCard.Dropdown
					p={rem(4)}
					className={editing ? styles.editing : undefined}
				>
					<Stack gap='xs'>
						<ActionIcon
							color='dark'
							variant='transparent'
							onClick={(e) => {
								toggle();
							}}
						>
							{editing ? (
								<IconEditOff stroke={1.5} />
							) : (
								<IconEdit stroke={1.5} />
							)}
						</ActionIcon>

						<ActionIcon
							color='red'
							variant='transparent'
							onClick={(e) => {
								handleRemoveSection(vitaSection.id);
							}}
						>
							<IconTrash stroke={1.5} />
						</ActionIcon>
					</Stack>
				</HoverCard.Dropdown>
			</HoverCard>
		</>
	);
};
