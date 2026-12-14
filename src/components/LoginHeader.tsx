import { Flex, IconFigma, Section } from "sds-futu";

export default function LoginHeader() {
  return (
    <Section
      className="login-header"
      elementType="header"
      variant="stroke"
      padding="800"
    >
      <Flex alignPrimary="center" alignSecondary="center">
        <IconFigma size="40" />
      </Flex>
    </Section>
  );
}
