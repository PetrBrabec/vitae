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
import { VitaSection } from '../VitaSection/VitaSection';

export const InteractiveVita: React.FC<{
	vita: Vita;
}> = ({ vita }) => (
	<>
		<Hero vita={vita} />

		{vita.vitaSections.map((section) => (
			<Container key={section.id} id={section.machineName} mb='xl'>
				<VitaSection title={section.title} content={section.content} />
			</Container>
		))}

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
	</>
);
