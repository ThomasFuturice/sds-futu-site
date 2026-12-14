import {
  Accordion,
  AccordionItem,
  Button,
  Flex,
  Footer,
  Header,
  Section,
  Text,
  TextContentTitle,
  useMediaQuery,
} from "sds-futu";
import "./HomePage.css";

const answer =
  "Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list.";

export default function HomePage() {
  const { isMobile } = useMediaQuery();

  return (
    <>
      <Header />
      <Section className="page-accordion-section">
        <Flex direction="column" gap="600" alignSecondary="center">
          <Flex
            className={isMobile ? "page-accordion page-accordion-mobile" : "page-accordion"}
            container
            direction="column"
            gap="1200"
            alignSecondary="center"
          >
            <TextContentTitle align="center" title="Hello" subtitle="Subheading" />
            <Accordion className="faq-accordion">
              <AccordionItem title="Title" defaultExpanded>
                <Text>{answer}</Text>
              </AccordionItem>
              <AccordionItem title="Title">
                <Text>{answer}</Text>
              </AccordionItem>
              <AccordionItem title="Title">
                <Text>{answer}</Text>
              </AccordionItem>
              <AccordionItem title="Title">
                <Text>{answer}</Text>
              </AccordionItem>
              <AccordionItem title="Title">
                <Text>{answer}</Text>
              </AccordionItem>
            </Accordion>
          </Flex>
          <Button variant="neutral" onPress={() => alert("SDS works")}>
            Hello SDS
          </Button>
        </Flex>
      </Section>
      <Footer />
    </>
  );
}
