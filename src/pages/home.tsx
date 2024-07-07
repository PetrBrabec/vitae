import { Anchor, Center, Container, Divider, Group, Text } from '@mantine/core';
import { useVita } from '~/data/useVita';
import { InteractiveVita } from '../components/vita/InteractiveVita/InteractiveVita';
import { Link } from 'wouter';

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
						<Link href='/editor'>
							<Anchor>Edit this page</Anchor>
						</Link>
					</Group>
				</Center>
			</Container>
		</>
	);
}

export default HomePage;
