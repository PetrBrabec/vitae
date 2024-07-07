import {
	Anchor,
	Box,
	Button,
	Chip,
	Group,
	rem,
	Spoiler,
	Stack,
	Text,
	Timeline,
} from '@mantine/core';
import React, { useMemo } from 'react';
import {
	IconCheck,
	IconChevronDown,
	IconChevronUp,
	IconCircleDotted,
} from '@tabler/icons-react';
import { useScrollIntoView, useViewportSize } from '@mantine/hooks';
import type { VitaItem, VitaItemSkill, VitaItemVertical } from '~/types/Schema';
import { HighlightingContext } from '~/data/HighlightContext';
import { useVita, useVitaItem } from '~/data/useVita';
import { formatVitaItemDuration } from '~/components/formatters/formatVitaItemDuration';

export const TimelineVitaItem: React.FC<{
	vitaItemId: string;
	editable?: boolean;
}> = ({ vitaItemId, editable }) => {
	const { vitaItem, vitaItemSkills, vitaItemVerticals } =
		useVitaItem(vitaItemId);

	const ctx = React.useContext(HighlightingContext);
	const viewport = useViewportSize();
	const { scrollIntoView, targetRef } = useScrollIntoView<HTMLDivElement>({
		offset: 120,
	});

	const isAnythingHighlighted = React.useMemo(
		() => ctx.vitaSkillIds.length > 0 || ctx.vitaVerticalIds.length > 0,
		[ctx.vitaSkillIds, ctx.vitaVerticalIds],
	);

	const isBackgroundHighlighted = React.useMemo(
		() =>
			vitaItemVerticals?.some((viv) =>
				ctx.vitaVerticalIds.includes(viv.vitaVerticalId),
			) || false,
		[ctx.vitaVerticalIds, vitaItemVerticals],
	);

	const showHighlight = React.useMemo(
		() => (isAnythingHighlighted ? isBackgroundHighlighted : false),
		[isAnythingHighlighted, isBackgroundHighlighted],
	);
	const isSkillHighlighted = React.useCallback(
		(vitaItemSkill: VitaItemSkill) =>
			ctx.vitaSkillIds.includes(vitaItemSkill.vitaSkillId),
		[ctx.vitaSkillIds],
	);

	const isAnythingHighlightedHere = React.useMemo(
		() => isBackgroundHighlighted || vitaItemSkills?.some(isSkillHighlighted),
		[isBackgroundHighlighted, isSkillHighlighted, vitaItemSkills],
	);

	const content = React.useMemo(
		() => (
			<Box id={vitaItemId}>
				<Text my='md' component='p'>
					{vitaItem.description}
				</Text>
				{vitaItemSkills && (
					<Chip.Group multiple value={ctx.vitaSkillIds}>
						<Group justify='left' mt='xs' mb='md' gap={rem(4)} ref={targetRef}>
							{vitaItemSkills.map((vis) => {
								return (
									<Chip
										key={vis.id}
										value={vis.vitaSkillId}
										onChange={() => {
											ctx.toggleSkillHighlight(vis.vitaSkillId);
											if (viewport.width <= 600) {
												setTimeout(() => scrollIntoView(), 100);
											}
										}}
										size='xs'
										color='indigo'
										variant='outline'
										icon={<IconCircleDotted size={12} />}
									>
										{vis.vitaSkill.name}
									</Chip>
								);
							})}
						</Group>
					</Chip.Group>
				)}
			</Box>
		),
		[
			ctx,
			scrollIntoView,
			targetRef,
			viewport.width,
			vitaItem.description,
			vitaItemSkills,
			vitaItemId,
		],
	);

	const organizationRender = useMemo(() => {
		if (
			vitaItem.data &&
			'organization' in vitaItem.data &&
			typeof vitaItem.data.organization === 'string'
		) {
			const organizationName = vitaItem.data.organization;

			if (vitaItem.type === 'project') {
				if (vitaItem.data.organizationUrl)
					return (
						<Anchor href={vitaItem.data.organizationUrl} mr='sm'>
							{organizationName}
						</Anchor>
					);
			}

			return (
				<Text c='dimmed' mr='sm'>
					{organizationName}
				</Text>
			);
		}
	}, [vitaItem.data, vitaItem.type]);

	const durationFormatted = useMemo(() => {
		return formatVitaItemDuration(vitaItem.startDate, vitaItem.endDate);
	}, [vitaItem.startDate, vitaItem.endDate]);

	return (
		<Timeline.Item
			title={vitaItem.title}
			bullet={showHighlight && <IconCheck color='#fff' size={30} stroke={4} />}
			lineVariant={
				isAnythingHighlighted
					? isBackgroundHighlighted
						? 'solid'
						: 'dotted'
					: undefined
			}
			pb='xs'
		>
			<Stack gap={0}>
				{organizationRender}

				{vitaItem.type === 'project' && (
					<Text component='p' fs='italic' m={0}>
						{vitaItem.data.projectDescription}
					</Text>
				)}
			</Stack>

			<Text c='dimmed'>{durationFormatted}</Text>

			{isAnythingHighlighted && !isAnythingHighlightedHere ? (
				<Spoiler
					maxHeight={0}
					showLabel={
						<Button
							component='div'
							mt='xs'
							variant='outline'
							leftSection={<IconChevronDown />}
						>
							Show details
						</Button>
					}
					hideLabel={
						<Button
							component='div'
							mt='xs'
							variant='outline'
							leftSection={<IconChevronUp />}
						>
							Hide details
						</Button>
					}
				>
					{content}
				</Spoiler>
			) : (
				content
			)}
		</Timeline.Item>
	);
};
