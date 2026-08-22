import {
  Box,
  Button,
  Container,
  Heading,
  HStack,
  Link,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

export default function Contact() {
  return (
    <Box
      id="contact"
      bg="gray.900"
      color="white"
      py={{ base: "5rem", md: "7.5rem" }}
    >
      <Container maxW="6xl">
        <SimpleGrid
          columns={{ base: 1, md: 2 }}
          gap={{ base: "3rem", md: "6rem" }}
          alignItems="center"
        >
          <VStack align="start" gap="1.5rem">
            <Text
              color="blue.300"
              fontSize="sm"
              fontWeight="semibold"
              letterSpacing="wide"
            >
              GET IN TOUCH
            </Text>

            <Heading
              as="h2"
              fontSize={{ base: "3xl", md: "5xl" }}
              lineHeight="1.1"
              letterSpacing="tight"
            >
              Let's build something
              <br />
              useful.
            </Heading>

            <Text
              color="whiteAlpha.600"
              fontSize={{ base: "md", md: "lg" }}
              lineHeight="1.8"
              maxW="35rem"
            >
              I'm open to discussing interesting engineering problems, projects
              and opportunities.
            </Text>
          </VStack>

          <VStack align="stretch" gap="1rem">
            <Button
              asChild
              size="lg"
              colorPalette="blue"
              justifyContent="flex-start"
              px="1.5rem"
            >
              <a href="mailto:your-email@example.com">Email Me</a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              justifyContent="flex-start"
              px="1.5rem"
            >
              <a
                href="https://www.linkedin.com/in/gaurav-dhuri/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              justifyContent="flex-start"
              px="1.5rem"
            >
              <a
                href="https://github.com/GauravDhuri"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </Button>
          </VStack>
        </SimpleGrid>

        <Box
          mt={{ base: "5rem", md: "7.5rem" }}
          pt="1.5rem"
          borderTop="1px solid"
          borderColor="whiteAlpha.200"
        >
          <HStack justify="space-between">
            <Text fontSize="sm" color="whiteAlpha.500">
              © {new Date().getFullYear()} Gaurav Dhuri
            </Text>

            <Link
              href="#"
              fontSize="sm"
              color="whiteAlpha.500"
              _hover={{ color: "white" }}
            >
              Back to top
            </Link>
          </HStack>
        </Box>
      </Container>
    </Box>
  );
}
