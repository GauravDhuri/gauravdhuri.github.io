import {
  Badge,
  Box,
  Button,
  Container,
  Heading,
  HStack,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

interface Project {
  title: string;
  period: string;
  description: string;
  technologies: string[];
  github?: string;
  live?: string;
}

const projects: Project[] = [
  {
    title: "Messenger Clone",
    period: "Nov 2024 — Dec 2024",
    description:
      "A real-time messaging application with OAuth authentication, persistent conversations and instant notifications.",
    technologies: [
      "Next.js",
      "MongoDB",
      "Prisma",
      "Pusher",
      "OAuth",
      "Tailwind CSS",
    ],
    live: "https://messenger-clone-mu.vercel.app/",
    github: "https://github.com/GauravDhuri/Messenger-Clone",
  },
  {
    title: "Space Adventure",
    period: "Personal Project",
    description:
      "A classic space shooter game built to explore game development, player controls, enemy behavior, shooting mechanics and collision detection.",
    technologies: ["Flutter", "Dart", "Flame Engine"],
    live: "https://space-adventure-one.vercel.app/",
    github: "https://github.com/GauravDhuri/Space-Adventure",
  },
];

export default function Projects() {
  return (
    <Box
      id="projects"
      bg="gray.900"
      color="white"
      py={{ base: "5rem", md: "7.5rem" }}
    >
      <Container maxW="6xl">
        <VStack align="start" gap="1rem" mb="3rem">
          <Text
            color="blue.300"
            fontSize="sm"
            fontWeight="semibold"
            letterSpacing="wide"
          >
            SELECTED WORK
          </Text>

          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "5xl" }}
            lineHeight="1.1"
            letterSpacing="tight"
          >
            Projects
          </Heading>

          <Text
            color="whiteAlpha.600"
            fontSize={{ base: "md", md: "lg" }}
            maxW="40rem"
            lineHeight="1.7"
          >
            A selection of projects that showcase my approach to product
            development and software engineering.
          </Text>
        </VStack>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="1.5rem">
          {projects.map((project) => (
            <Box
              key={project.title}
              display="flex"
              flexDirection="column"
              minH="22rem"
              p="1.5rem"
              border="1px solid"
              borderColor="whiteAlpha.200"
              borderRadius="xl"
              bg="gray.950"
              transition="all 0.25s ease"
              _hover={{
                transform: "translateY(-0.375rem)",
                borderColor: "blue.400",
              }}
            >
              <VStack align="start" gap="0.75rem" flex="1">
                <Text color="blue.300" fontSize="sm" fontWeight="medium">
                  {project.period}
                </Text>

                <Heading as="h3" fontSize="xl" letterSpacing="tight">
                  {project.title}
                </Heading>

                <Text color="whiteAlpha.600" fontSize="sm" lineHeight="1.7">
                  {project.description}
                </Text>

                <HStack gap="0.5rem" flexWrap="wrap" pt="0.5rem">
                  {project.technologies.map((technology) => (
                    <Badge
                      key={technology}
                      variant="subtle"
                      colorPalette="blue"
                    >
                      {technology}
                    </Badge>
                  ))}
                </HStack>
              </VStack>

              <HStack gap="0.75rem" mt="2rem">
                {project.github && (
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    borderColor="whiteAlpha.300"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </Button>
                )}

                {project.live && (
                  <Button asChild size="sm" colorPalette="blue">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                    </a>
                  </Button>
                )}
              </HStack>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
