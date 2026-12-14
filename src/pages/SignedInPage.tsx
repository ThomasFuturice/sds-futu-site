import {
  Button,
  Flex,
  Section,
  Text,
  TextTitlePage,
  useAuth,
} from "sds-futu";
import "./LoginPage.css";

export default function SignedInPage() {
  const { user, logout } = useAuth();

  return (
    <Section
      className="login"
      padding="600"
      paddingTop="1200"
      paddingBottom="800"
    >
      <Flex
        className="login__layout"
        direction="column"
        alignSecondary="stretch"
        gap="800"
      >
        <Flex direction="column" gap="200">
          <TextTitlePage>You're signed in</TextTitlePage>
          <Text className="login__subtitle">Signed in as {user?.email}.</Text>
        </Flex>
        <Button variant="neutral" onPress={logout}>
          Sign out
        </Button>
      </Flex>
    </Section>
  );
}
