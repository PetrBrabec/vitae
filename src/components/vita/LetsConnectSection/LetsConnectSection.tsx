import { Container, Center, Text } from "@mantine/core";
import { Contacts } from "../Contacts/Contacts";

export const LetsConnectSection: React.FC = () => (
  <Container mt="xl" mb="xl">
    <Center mb="md">
      <Text c="dimmed">Let's connect!</Text>
    </Center>
    <Contacts />
  </Container>
)