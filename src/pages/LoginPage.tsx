import type { FormEvent } from "react";
import {
  Button,
  CheckboxField,
  Flex,
  Form,
  InputField,
  Section,
  Text,
  TextLink,
  TextSmall,
  TextTitlePage,
  useAuth,
} from "sds-futu";
import LoginHeader from "../components/LoginHeader";
import "./LoginPage.css";

export default function LoginPage() {
  // Demo sign-in: sds-futu's mock auth accepts any email and password.
  const { login, isLoading, error } = useAuth();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    login({
      email: String(data.get("email") ?? ""),
      password: String(data.get("password") ?? ""),
    }).catch(() => {
      // The error is shown from the auth context below.
    });
  };

  return (
    <>
      <LoginHeader />
      <Section
        className="login"
        padding="600"
        paddingTop="1200"
        paddingBottom="800"
      >
        <Flex
          className="login__layout"
          direction="column"
          alignPrimary="space-between"
          alignSecondary="stretch"
          gap="800"
        >
          <Flex direction="column" alignSecondary="stretch" gap="800">
            <Flex direction="column" gap="200">
              <TextTitlePage className="login__title">Welcome back</TextTitlePage>
              <Text className="login__subtitle">
                Sign in to pick up where you left off.
              </Text>
            </Flex>

            <Form onSubmit={handleSubmit}>
              <InputField
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                isRequired
              />
              <InputField
                label="Password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                isRequired
              />
              <Flex
                direction="row"
                alignPrimary="space-between"
                alignSecondary="center"
                gap="400"
              >
                <CheckboxField label="Remember me" name="remember" defaultSelected />
                <TextLink className="login__forgot" href="#">
                  Forgotten password?
                </TextLink>
              </Flex>
              {error && (
                <TextSmall className="login__error">{error.message}</TextSmall>
              )}
              <Button variant="primary" type="submit" isDisabled={isLoading}>
                {isLoading ? "Signing in…" : "Sign in"}
              </Button>
            </Form>
          </Flex>

          <Flex direction="column" alignSecondary="center" gap="400">
            <Text>
              New here? <TextLink href="#">Create an account</TextLink>
            </Text>
            <TextSmall className="login__legal">
              By continuing, you agree to our <TextLink href="#">Terms</TextLink>{" "}
              and <TextLink href="#">Privacy Policy</TextLink>.
            </TextSmall>
          </Flex>
        </Flex>
      </Section>
    </>
  );
}
