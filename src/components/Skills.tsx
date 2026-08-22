import {
  Badge,
  Box,
  Container,
  Heading,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    description: "Building modern, responsive and accessible user interfaces.",
    skills: ["React", "TypeScript", "JavaScript", "Chakra UI", "HTML", "CSS"],
  },
  {
    category: "Backend",
    description: "Designing APIs and backend services for web applications.",
    skills: ["Node.js", "Express", "LoopBack", "REST APIs"],
  },
  {
    category: "Databases & Infrastructure",
    description: "Working with relational, NoSQL and caching systems.",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "Sequelize"],
  },
  {
    category: "Testing & Quality",
    description:
      "Building reliable software through automated testing and accessibility.",
    skills: ["Jest", "Cypress", "React Testing Library", "Accessibility"],
  },
  {
    category: "Architecture & Security",
    description: "Designing maintainable systems and secure application flows.",
    skills: ["Microservices", "OAuth", "JWT", "Authentication"],
  },
];

export default function Skills() {
  return (
    <Box
      id="skills"
      bg="gray.900"
      color="white"
      py={{ base: "5rem", md: "7.5rem" }}
    >
      <Container maxW="6xl">
        {/* Section Header */}
        <VStack align="start" gap="1rem" mb="3rem">
          <Text
            color="blue.300"
            fontSize="sm"
            fontWeight="semibold"
            letterSpacing="wide"
          >
            SKILLS
          </Text>

          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "5xl" }}
            letterSpacing="tight"
          >
            Tools I work with
          </Heading>

          <Text
            color="whiteAlpha.600"
            fontSize={{ base: "md", md: "lg" }}
            maxW="40rem"
            lineHeight="1.7"
          >
            Technologies and engineering practices I've worked with across
            frontend, backend and full-stack projects.
          </Text>
        </VStack>

        {/* Skill Groups */}
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="1.5rem">
          {skillGroups.map((group) => (
            <Box
              key={group.category}
              p={{ base: "1.5rem", md: "2rem" }}
              border="1px solid"
              borderColor="whiteAlpha.200"
              borderRadius="xl"
              bg="gray.950"
              transition="all 0.2s ease"
              _hover={{
                borderColor: "blue.400",
                transform: "translateY(-0.125rem)",
              }}
            >
              <VStack align="start" gap="1rem">
                <Heading as="h3" fontSize="xl" letterSpacing="tight">
                  {group.category}
                </Heading>

                <Text color="whiteAlpha.600" fontSize="sm" lineHeight="1.6">
                  {group.description}
                </Text>

                <Box>
                  {group.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="subtle"
                      colorPalette="blue"
                      mr="0.5rem"
                      mb="0.5rem"
                    >
                      {skill}
                    </Badge>
                  ))}
                </Box>
              </VStack>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
