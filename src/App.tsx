import { Button, Flex, Footer, Header, Section } from "sds-futu";

export default function App() {
  return (
    <>
      <Header />
      <Section padding="600">
        <Flex direction="column" gap="600">
          <Button variant="neutral" onPress={() => alert("SDS works")}>
            Hello SDS
          </Button>
        </Flex>
      </Section>
      <Footer />
    </>
  );
}
