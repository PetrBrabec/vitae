import { useMantineTheme, Group, ActionIcon } from "@mantine/core"
import {
  IconBrandTelegram,
  IconMail,
  IconBrandLinkedin,
} from "@tabler/icons-react"
import { useVita } from "~/data/useVita"

export const Contacts: React.FC = () => {
  const theme = useMantineTheme()
  const vita = useVita()

  const contactIcons = vita.personalInformation.contacts.map((contact) => {
    const props = {
      email: {
        icon: <IconMail size={50} stroke={1.8} />,
        href: `mailto:${contact.value}`,
      },
      telegram: {
        icon: <IconBrandTelegram size={38} stroke={1.8} />,
        href: `https://t.me/${contact.value}`,
      },
      linkedin: {
        icon: <IconBrandLinkedin size={37} />,
        href: `https://www.linkedin.com/in/${contact.value}`,
      },
    }[contact.type]

    if (!props) return null

    return (
      <ActionIcon
        key={contact.type}
        size="xl"
        component="a"
        href={props.href}
        variant="transparent"
        color={theme.colors.blue[6]}
      >
        {props.icon}
      </ActionIcon>
    )
  })

  return (
    <Group justify="center" align="center">
      {contactIcons}
    </Group>
  )
}
