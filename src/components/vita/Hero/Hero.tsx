import { Title, Text, Container } from '@mantine/core';
import { Dots } from './Dots';
import classes from './Hero.module.css';
import { Contacts } from '../Contacts/Contacts';
import type { Vita } from '~/types/Schema';

export const Hero: React.FC<{ vita: Vita }> = ({ vita }) => {
	return (
		<Container className={classes.wrapper} size={1400}>
			<Dots className={classes.dots} style={{ left: 0, top: 0 }} />
			<Dots className={classes.dots} style={{ left: 60, top: 0 }} />
			<Dots className={classes.dots} style={{ left: 0, top: 140 }} />
			<Dots className={classes.dots} style={{ right: 0, top: 60 }} />

			<div className={classes.inner}>
				<Title className={classes.title}>
					Hi! I'm{' '}
					<Text
						unstyled
						component='span'
						className={classes.highlight}
						inherit
						style={{ whiteSpace: 'nowrap' }}
					>
						{vita.personalInformation.firstName}{' '}
						{vita.personalInformation.lastName}
					</Text>
				</Title>

				<Container p={0} size={600}>
					<Text unstyled size='lg' c='dimmed' className={classes.description}>
						The <b>{vita.title}</b> you are looking for.
					</Text>
				</Container>

				<Contacts />
			</div>
		</Container>
	);
};
