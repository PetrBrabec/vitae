import { Chip, Group, Tooltip, Text } from '@mantine/core';
import { useContext } from 'react';
import { HighlightingContext } from '~/data/HighlightContext';
import { useVita } from '~/data/useVita';

export const VitaVerticals: React.FC = () => {
	const vita = useVita();
	const { isVerticalHighlighted, toggleVerticalHighlight } =
		useContext(HighlightingContext);

	return (
		<Chip.Group multiple>
			<Group justify='left' mt='md'>
				{vita.vitaVerticals.map((vitaVertical) => (
					<Tooltip
						key={vitaVertical.id}
						transitionProps={{
							transition: 'pop',
						}}
						label={
							<Text fz='sm'>
								Filter experience in <b>{vitaVertical.name}</b> vertical
							</Text>
						}
						refProp='rootRef'
						withArrow
					>
						<Chip
							value={vitaVertical.id}
							checked={isVerticalHighlighted(vitaVertical.id)}
							onChange={() => toggleVerticalHighlight(vitaVertical.id)}
						>
							{vitaVertical.name}
						</Chip>
					</Tooltip>
				))}
			</Group>
		</Chip.Group>
	);
};
