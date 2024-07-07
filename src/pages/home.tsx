import { Anchor, Center, Container, Divider, Group, Text } from '@mantine/core';
import { useVita } from '~/data/useVita';
import { InteractiveVita } from '../components/vita/InteractiveVita/InteractiveVita';

function HomePage() {
	const vita = useVita();

	return (
		<>
			<InteractiveVita vita={vita} />

			<Container pt='xl' pb='xl'>
				<Center>
					<Group>
						<Text>
							Built with <Anchor href='#'>Vitae</Anchor>
						</Text>
						<Divider orientation='vertical' />
						<Anchor href='/editor'>Edit this page</Anchor>
					</Group>
				</Center>
			</Container>
		</>
	);
}

export default HomePage;
