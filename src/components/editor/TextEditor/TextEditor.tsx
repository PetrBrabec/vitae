import { RichTextEditor, Link } from '@mantine/tiptap';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { marked } from 'marked';
import styles from './TextEditor.module.css';
import TurndownService from 'turndown';
import { useMemo } from 'react';
import { TypographyStylesProvider } from '@mantine/core';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
// import Highlight from '@tiptap/extension-highlight';
// import Superscript from '@tiptap/extension-superscript';
// import SubScript from '@tiptap/extension-subscript';

export const TextEditor: React.FC<{
	value: string;
	placeholder?: string;
	onChange: (value: string) => void;
}> = ({ value, onChange, placeholder }) => {
	const turndownService = useMemo(() => new TurndownService(), []);
	const editor = useEditor({
		extensions: [
			StarterKit,
			Underline,
			Link,
			Placeholder.configure({ placeholder }),
			// Superscript,
			// SubScript,
			// Highlight,
			// TextAlign.configure({ types: ['heading', 'paragraph'] }),
		],
		content: marked.parse(value),
		onUpdate: ({ editor }) => {
			if (editor.getHTML() !== value) {
				onChange(turndownService.turndown(editor.getHTML()));
			}
		},
	});

	return (
		<RichTextEditor editor={editor} className={styles.tiptap}>
			<RichTextEditor.Toolbar sticky stickyOffset={60}>
				<RichTextEditor.ControlsGroup>
					<RichTextEditor.Bold />
					<RichTextEditor.Italic />
					<RichTextEditor.Underline />
					<RichTextEditor.Strikethrough />
					<RichTextEditor.ClearFormatting />
					{/* <RichTextEditor.Highlight /> */}
					<RichTextEditor.Code />
				</RichTextEditor.ControlsGroup>

				<RichTextEditor.ControlsGroup>
					<RichTextEditor.H1 />
					<RichTextEditor.H2 />
					<RichTextEditor.H3 />
					<RichTextEditor.H4 />
				</RichTextEditor.ControlsGroup>

				<RichTextEditor.ControlsGroup>
					<RichTextEditor.Blockquote />
					<RichTextEditor.Hr />
					<RichTextEditor.BulletList />
					<RichTextEditor.OrderedList />
					{/* <RichTextEditor.Subscript />
					<RichTextEditor.Superscript /> */}
				</RichTextEditor.ControlsGroup>

				<RichTextEditor.ControlsGroup>
					<RichTextEditor.Link />
					<RichTextEditor.Unlink />
				</RichTextEditor.ControlsGroup>
				{/* 
				<RichTextEditor.ControlsGroup>
					<RichTextEditor.AlignLeft />
					<RichTextEditor.AlignCenter />
					<RichTextEditor.AlignJustify />
					<RichTextEditor.AlignRight />
				</RichTextEditor.ControlsGroup> */}

				<RichTextEditor.ControlsGroup>
					<RichTextEditor.Undo />
					<RichTextEditor.Redo />
				</RichTextEditor.ControlsGroup>
			</RichTextEditor.Toolbar>

			<RichTextEditor.Content className={styles.tiptap_content} />
		</RichTextEditor>
	);
};
