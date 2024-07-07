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

export const InteractiveVita: React.FC<{
	vita: Vita;
	editable?: boolean;
}> = ({ vita, editable }) => (
	<>
		<Hero />

		{vita.vitaSections.map((section) => (
			<Box key={section.id}>
				<Container id={section.machineName} mb='xl'>
					<VitaSectionEditWrapper id={section.id}>
						<VitaSection title={section.title} content={section.content} />
					</VitaSectionEditWrapper>
				</Container>
				<Divider label={<Anchor>Add Section</Anchor>} mt='xl' mb='md' />
			</Box>
		))}

		<Container id='experience'>
			<Title order={2}>Experience</Title>

			<HighlightContextProvider>
				<VitaVerticals />
				<VitaSkills />
				<Timeline my='xl'>
					{vita.vitaItems.map((vitaItem) => (
						<TimelineVitaItem
							key={vitaItem.id}
							vitaItemId={vitaItem.id}
							editable={editable}
						/>
					))}
				</Timeline>
			</HighlightContextProvider>

			<LetsConnectSection />
		</Container>
	</>
);
