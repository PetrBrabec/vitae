import { Chip, Group, rem, Tooltip, Text } from '@mantine/core';
import { IconCircleDotted } from '@tabler/icons-react';
import React from 'react';
import { HighlightingContext } from '~/data/HighlightContext';
import { useVita } from '~/data/useVita';

export const VitaSkills: React.FC = () => {
	const vita = useVita();
	const { vitaSkillIds, toggleSkillHighlight } =
		React.useContext(HighlightingContext);

	return (
		<Chip.Group multiple value={vitaSkillIds}>
			<Group justify='left' mt='xs' mb='md' gap={rem(4)}>
				{vita.vitaSkills.map((skill, index) => {
					return (
						<Tooltip
							key={skill.id}
							transitionProps={{
								transition: 'pop',
							}}
							label={
								<Text fz='sm'>
									Filter experience in <b>{skill.id}</b>
								</Text>
							}
							refProp='rootRef'
							withArrow
						>
							<Chip
								value={skill.id}
								onChange={() => {
									toggleSkillHighlight(skill.id);
								}}
								size='xs'
								color='indigo'
								variant='outline'
								icon={<IconCircleDotted size={12} />}
							>
								{skill.name}
							</Chip>
						</Tooltip>
					);
				})}
			</Group>
		</Chip.Group>
	);
};
