import {
	AppShell,
	Burger,
	Button,
	Divider,
	Group,
	Menu,
	rem,
	ScrollArea,
	Stack,
	Text,
	TextInput,
	Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useForm } from '@mantine/form';
import { zod4Resolver } from 'mantine-form-zod-resolver';
import {
	IconChevronDown,
	IconDeviceFloppy,
	IconFlag,
} from '@tabler/icons-react';
import type React from 'react';
import { VitaEditor } from '~/components/editor/VitaEditor/VitaEditor';
import {
	useVitaEditor,
	VitaEditorContextProvider,
} from '~/data/VitaEditorContext';
import { VitaPersonalInformationSchema, VitaSchema } from '~/types/Schema';

function Editor() {
	const { isChanged } = useVitaEditor();
	const [mobileOpened, { toggle: toggleMobile }] = useDisclosure(false);
	const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(false);

	return (
		<AppShell
			header={{
				height: 60,
			}}
			aside={{
				width: 300,
				breakpoint: 'sm',
				collapsed: { mobile: !mobileOpened, desktop: !desktopOpened },
			}}
			padding='md'
		>
			<AppShell.Header style={{ zIndex: 100 }}>
				<Group h='100%' w='100%'>
					<Group gap={0}>
						<Text pl='lg' fw='lighter' fz='h2'>
							Vita
						</Text>
						<Text pr='lg' fw='lighter' fz='h2' c='blue'>
							e
						</Text>
						<Divider orientation='vertical' />
						<Text pl='lg' fw='lighter' fz='h3'>
							Editor
						</Text>
					</Group>
					<Group h='100%' px='md' justify='end' flex={1}>
						<Button.Group>
							<Button variant='default' disabled={!isChanged}>
								Save
							</Button>
							<Menu shadow='md' width={200} position='bottom-end'>
								<Menu.Target>
									<Button variant='default' p={rem(4)}>
										<IconChevronDown size={18} />
									</Button>
								</Menu.Target>

								<Menu.Dropdown>
									<Menu.Item
										disabled={!isChanged}
										leftSection={<IconDeviceFloppy size={20} stroke={1.2} />}
									>
										Save as new variant
									</Menu.Item>
									<Menu.Item leftSection={<IconFlag size={20} stroke={1.2} />}>
										Make default
									</Menu.Item>
								</Menu.Dropdown>
							</Menu>
						</Button.Group>
						<Burger
							opened={mobileOpened}
							onClick={toggleMobile}
							hiddenFrom='sm'
							size='sm'
						/>
						<Burger
							opened={desktopOpened}
							onClick={toggleDesktop}
							visibleFrom='sm'
							size='sm'
						/>
						{/* <MantineLogo size={30} /> */}
					</Group>
				</Group>
			</AppShell.Header>
			<AppShell.Aside>
				<AppShell.Section p='md' fz='h4'>
					<Title order={3} mb='sm'>
						Personal Information
					</Title>
					<PersonalInformationForm />
				</AppShell.Section>
				<AppShell.Section p='md' pb={0} fz='h3'>
					Variants
				</AppShell.Section>
				<AppShell.Section grow mb='md' component={ScrollArea}>
					{/* <NavLink
            label=''
            px='md'
            href={`#${vitaSection.machineName}`}
            active={openedSectionMachineName === vitaSection.machineName}
          /> */}
				</AppShell.Section>
				{/* <AppShell.Section>
					Navbar footer – always at the bottom
				</AppShell.Section> */}
			</AppShell.Aside>
			<AppShell.Main style={{ zIndex: 50 }}>
				<VitaEditor />
			</AppShell.Main>
		</AppShell>
	);
}

const VitaEditorPage = () => (
	<VitaEditorContextProvider>
		<Editor />
	</VitaEditorContextProvider>
);

export default VitaEditorPage;

export const PersonalInformationForm: React.FC = () => {
	const { vita, setVita, isChanged } = useVitaEditor();

	const form = useForm({
		initialValues: {
			...vita.personalInformation,
			contacts: [],
			title: vita.title,
		},
		validate: zod4Resolver(
			VitaPersonalInformationSchema.extend({
				title: VitaSchema.shape.title,
			}),
		),
	});

	const handleSave = () => {
		const { title, ...personalInformation } = form.values;
		setVita((prev) => ({
			...prev,
			personalInformation,
			title,
		}));
	};

	return (
		<form
			onSubmit={form.onSubmit(handleSave, (e) =>
				console.log('validation error:', e),
			)}
		>
			<Stack gap='md'>
				<TextInput required label='Title' {...form.getInputProps('title')} />
				<TextInput
					required
					label='First Name'
					{...form.getInputProps('firstName')}
				/>
				<TextInput
					required
					label='Last Name'
					{...form.getInputProps('lastName')}
				/>
				<Button type='submit' mt='sm'>
					Save
				</Button>
			</Stack>
		</form>
	);
};
