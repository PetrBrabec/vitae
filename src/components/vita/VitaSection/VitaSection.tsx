import { Box, Title, TypographyStylesProvider } from '@mantine/core';
import { marked } from 'marked';
import styles from './VitaSection.module.css';

export const VitaSection: React.FC<{ content: string; title: string }> = ({
	content,
	title,
}) => {
	return (
		<Box>
			<Title order={2} mb='md'>
				{title}
			</Title>
			<TypographyStylesProvider>
				<div
					className={styles.markdown_render}
					// biome-ignore lint/security/noDangerouslySetInnerHtml: <explanation>
					dangerouslySetInnerHTML={{ __html: marked.parse(content) }}
				/>
			</TypographyStylesProvider>
		</Box>
	);
};
