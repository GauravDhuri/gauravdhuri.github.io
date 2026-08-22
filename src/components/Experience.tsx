import {
  Badge,
  Box,
  Container,
  Heading,
  HStack,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

interface Role {
  title: string;
  period: string;
  description: string[];
  technologies: string[];
}

interface ExperienceItem {
  company: string;
  period: string;
  location: string;
  roles: Role[];
}

const experience: ExperienceItem[] = [
  {
    company: "Incubyte",
    period: "Mar 2025 — Present",
    location: "Ahmedabad, India · Remote",
    roles: [
      {
        title: "Software Craftsperson",
        period: "Mar 2025 — Present",
        description: [
          "Working on software engineering projects with a focus on clean code, maintainability, testing, accessibility and collaborative engineering practices.",
        ],
        technologies: [
          "React",
          "TypeScript",
          "Node.js",
          "Testing",
          "Accessibility",
        ],
      },
    ],
  },
  {
    company: "Servify",
    period: "Jun 2021 — Mar 2025",
    location: "Mumbai, India · Hybrid",
    roles: [
      {
        title: "Product Engineer II",
        period: "Jan 2024 — Mar 2025",
        description: [
          "Restructured cost retrieval logic based on brand and plan rules to improve margin calculation accuracy.",
          "Revamped diagnosis workflows to support multiple attempts and offline submissions.",
          "Integrated SEPA as a supported payment method.",
          "Migrated legacy LoopBack services to Express to improve maintainability and reduce technical debt.",
        ],
        technologies: ["Node.js", "Express", "MySQL", "React", "SEPA"],
      },
      {
        title: "Product Engineer",
        period: "Sep 2021 — Dec 2023",
        description: [
          "Integrated Oracle ERP to streamline partner management and support IPO-readiness efforts.",
          "Migrated core systems from a monolith to microservices.",
          "Built an internal portal for triggering microservice workflows used by business operations.",
          "Developed a data analytics project using CronJobs and React.",
          "Implemented a global Redis caching system for reusable data such as countries, languages and states.",
          "Resolved security vulnerabilities and documented projects to improve engineering collaboration.",
        ],
        technologies: [
          "Node.js",
          "React",
          "MySQL",
          "Redis",
          "Microservices",
          "Oracle ERP",
        ],
      },
      {
        title: "Product Engineer Intern",
        period: "Jun 2021 — Aug 2021",
        description: [
          "Developed hands-on expertise in Node.js and Express through production-oriented projects.",
          "Created company-wide technical documentation to improve knowledge sharing and collaboration.",
        ],
        technologies: ["Node.js", "Express", "MySQL", "JavaScript"],
      },
    ],
  },
  {
    company: "Mesbro Technologies",
    period: "Dec 2020 — Feb 2021",
    location: "Mumbai, India · Hybrid",
    roles: [
      {
        title: "Mobile Application Developer Intern",
        period: "Dec 2020 — Feb 2021",
        description: [
          "Developed a B2B mobile application using Flutter, gaining hands-on experience in mobile application development.",
        ],
        technologies: ["Flutter", "Dart", "JSON"],
      },
    ],
  },
];

export default function Experience() {
  return (
    <Box
      id="experience"
      bg="gray.950"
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
            EXPERIENCE
          </Text>

          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "5xl" }}
            letterSpacing="tight"
          >
            Where I've worked
          </Heading>

          <Text
            color="whiteAlpha.600"
            fontSize={{ base: "md", md: "lg" }}
            maxW="40rem"
            lineHeight="1.7"
          >
            My journey across software engineering, backend systems, frontend
            applications and product development.
          </Text>
        </VStack>

        {/* Experience */}
        <VStack align="stretch" gap="1.5rem">
          {experience.map((company) => (
            <Box
              key={company.company}
              p={{ base: "1.5rem", md: "2rem" }}
              border="1px solid"
              borderColor="whiteAlpha.200"
              borderRadius="xl"
              bg="whiteAlpha.50"
              transition="all 0.2s ease"
              _hover={{
                borderColor: "blue.400",
              }}
            >
              {/* Company Header */}
              <SimpleGrid columns={{ base: 1, md: 3 }} gap="1.5rem">
                <Box>
                  <Heading as="h3" fontSize="2xl" letterSpacing="tight">
                    {company.company}
                  </Heading>

                  <Text mt="0.5rem" color="whiteAlpha.500" fontSize="sm">
                    {company.location}
                  </Text>

                  <Text
                    mt="0.25rem"
                    color="blue.300"
                    fontSize="sm"
                    fontWeight="medium"
                  >
                    {company.period}
                  </Text>
                </Box>

                {/* Roles */}
                <VStack
                  align="stretch"
                  gap="2.5rem"
                  gridColumn={{ md: "span 2" }}
                >
                  {company.roles.map((role, index) => (
                    <Box
                      key={`${company.company}-${role.title}`}
                      position="relative"
                      pl={{ base: "0", md: "1.5rem" }}
                      borderLeft={{
                        base: "none",
                        md: "1px solid",
                      }}
                      borderColor="whiteAlpha.200"
                    >
                      {/* Role */}
                      <Heading as="h4" fontSize="xl" letterSpacing="tight">
                        {role.title}
                      </Heading>

                      <Text
                        mt="0.25rem"
                        color="blue.300"
                        fontSize="sm"
                        fontWeight="medium"
                      >
                        {role.period}
                      </Text>

                      {/* Description */}
                      <VStack align="start" gap="0.5rem" mt="1rem">
                        {role.description.map((description) => (
                          <Text
                            key={description}
                            color="whiteAlpha.600"
                            fontSize="sm"
                            lineHeight="1.7"
                          >
                            • {description}
                          </Text>
                        ))}
                      </VStack>

                      {/* Technologies */}
                      <HStack gap="0.5rem" mt="1.25rem" flexWrap="wrap">
                        {role.technologies.map((technology) => (
                          <Badge
                            key={technology}
                            variant="subtle"
                            colorPalette="blue"
                          >
                            {technology}
                          </Badge>
                        ))}
                      </HStack>

                      {/* Divider between roles */}
                      {index < company.roles.length - 1 && (
                        <Box
                          position="absolute"
                          bottom="-1.25rem"
                          left="1.5rem"
                          right="0"
                          borderBottom="1px solid"
                          borderColor="whiteAlpha.100"
                        />
                      )}
                    </Box>
                  ))}
                </VStack>
              </SimpleGrid>
            </Box>
          ))}
        </VStack>
      </Container>
    </Box>
  );
}
