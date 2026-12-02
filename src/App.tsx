import { Section, Flex, Button, Footer } from "sds-futu";

export default function App() {
  return (
    <>
      <Section>
        <Flex direction="column" gap="600">
          <Button variant="primary" onPress={() => alert("SDS works")}>
            Hello SDS
          </Button>
        </Flex>
      </Section>
      <Footer />
    </>
  );
}