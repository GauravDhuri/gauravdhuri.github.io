import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

const highlights = [
  {
    title: "4+ Years",
    description: "Professional software engineering experience",
  },
  {
    title: "Frontend",
    description: "React, TypeScript, JavaScript and modern UI systems",
  },
  {
    title: "Backend",
    description: "Node.js, Express, APIs and database-driven applications",
  },
  {
    title: "Engineering",
    description: "Testing, accessibility, performance and maintainable code",
  },
];

export default function About() {
  return (
    <Box
      id="about"
      bg="gray.950"
      color="white"
      py={{ base: "5rem", md: "7.5rem" }}
    >
      <Container maxW="6xl">
        <SimpleGrid
          columns={{ base: 1, lg: 2 }}
          gap={{ base: "3rem", lg: "6rem" }}
        >
          {/* Introduction */}
          <VStack align="start" gap="1.5rem">
            <Text
              color="blue.300"
              fontSize="sm"
              fontWeight="semibold"
              letterSpacing="wide"
            >
              ABOUT ME
            </Text>

            <Heading
              as="h2"
              fontSize={{ base: "3xl", md: "5xl" }}
              lineHeight="1.1"
              letterSpacing="tight"
            >
              I enjoy building things
              <br />
              that work well.
            </Heading>

            <Text
              color="whiteAlpha.700"
              fontSize={{ base: "md", md: "lg" }}
              lineHeight="1.8"
              maxW="40rem"
            >
              I'm a software engineer focused on building reliable, scalable and
              accessible web applications. My primary stack revolves around
              React, TypeScript and Node.js.
            </Text>

            <Text
              color="whiteAlpha.700"
              fontSize={{ base: "md", md: "lg" }}
              lineHeight="1.8"
              maxW="40rem"
            >
              I care about writing maintainable code, understanding the problem
              before solving it, and creating experiences that are simple for
              users and developers alike.
            </Text>
          </VStack>

          {/* Highlights */}
          <SimpleGrid
            columns={{ base: 1, sm: 2 }}
            gap="1rem"
            alignContent="start"
          >
            {highlights.map((item) => (
              <Box
                key={item.title}
                p="1.5rem"
                border="1px solid"
                borderColor="whiteAlpha.200"
                borderRadius="lg"
                bg="whiteAlpha.50"
                transition="all 0.2s ease"
                _hover={{
                  borderColor: "blue.400",
                  transform: "translateY(-0.25rem)",
                }}
              >
                <Text fontSize="xl" fontWeight="bold" color="white" mb="0.5rem">
                  {item.title}
                </Text>

                <Text fontSize="sm" color="whiteAlpha.600" lineHeight="1.6">
                  {item.description}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </SimpleGrid>
      </Container>
    </Box>
  );
}
