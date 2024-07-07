import {
	Container,
	Title,
	List,
	Timeline,
	rem,
	Divider,
	Anchor,
	Box,
} from '@mantine/core';
import { VitaSectionEditWrapper } from '~/components/editor/VitaSectionEditWrapper/VitaSectionEditWrapper';
import { Hero } from '~/components/vita/Hero/Hero';
import { LetsConnectSection } from '~/components/vita/LetsConnectSection/LetsConnectSection';
import { TimelineVitaItem } from '~/components/vita/VitaItem.tsx/TimelineVitaItem';
import { VitaSkills } from '~/components/vita/VitaSkills/VitaSkills';
import { VitaVerticals } from '~/components/vita/VitaVerticals/VitaVerticals';
import { HighlightContextProvider } from '~/data/HighlightContext';
import type { Vita } from '~/types/Schema';
import { VitaSection } from '../../vita/VitaSection/VitaSection';
import { useVitaEditor } from '~/data/VitaEditorContext';
import React from 'react';

export const VitaEditor: React.FC = () => {
	const { vita, setVita } = useVitaEditor();

	const handleAddSection = React.useCallback(
		(index: number) => {
			const newSection = {
				id: Math.random().toString(36).substring(7),
				title: 'New Section',
				content: '',
				machineName: 'new-section',
			};

			setVita((prev) => {
				const newSections = [...prev.vitaSections];
				newSections.splice(index, 0, newSection);
				return { ...prev, vitaSections: newSections };
			});
		},
		[setVita],
	);

	return (
		<Box px='xl'>
			<Hero vita={vita} />

			{vita.vitaSections.map((section, index) => {
				const isFirst = index === 0;
				return (
					<Box key={section.id}>
						{isFirst && (
							<Container>
								<Divider
									label={
										<Anchor onClick={() => handleAddSection(0)}>
											Add Section
										</Anchor>
									}
									mt='xl'
									mb='md'
								/>
							</Container>
						)}
						<Container id={section.machineName} mb='xl'>
							<VitaSectionEditWrapper id={section.id}>
								<VitaSection title={section.title} content={section.content} />
							</VitaSectionEditWrapper>
						</Container>
						<Container>
							<Divider
								label={
									<Anchor onClick={() => handleAddSection(index + 1)}>
										Add Section
									</Anchor>
								}
								mt='xl'
								mb='md'
							/>
						</Container>
					</Box>
				);
			})}

			<Container id='experience'>
				<Title order={2}>Experience</Title>

				<HighlightContextProvider>
					<VitaVerticals />
					<VitaSkills />
					<Timeline my='xl'>
						{vita.vitaItems.map((vitaItem) => (
							<TimelineVitaItem key={vitaItem.id} vitaItemId={vitaItem.id} />
						))}
					</Timeline>
				</HighlightContextProvider>

				<LetsConnectSection />
			</Container>
		</Box>
	);
};
