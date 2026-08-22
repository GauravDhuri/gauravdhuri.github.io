import {
  Box,
  Button,
  Container,
  Heading,
  HStack,
  Link,
  Text,
  VStack,
} from "@chakra-ui/react";

export default function Hero() {
  return (
    <Box
      minH="calc(100vh - 4.5rem)"
      display="flex"
      alignItems="center"
      bg="gray.950"
      position="relative"
      overflow="hidden"
    >
      {/* Background glow */}
      <Box
        position="absolute"
        top="-12.5rem"
        right="-12.5rem"
        w="31.25rem"
        h="31.25rem"
        bg="blue.500"
        opacity={0.08}
        filter="blur(7.5rem)"
        borderRadius="full"
        pointerEvents="none"
      />

      <Box
        position="absolute"
        bottom="-15rem"
        left="-15rem"
        w="35rem"
        h="35rem"
        bg="purple.500"
        opacity={0.05}
        filter="blur(8rem)"
        borderRadius="full"
        pointerEvents="none"
      />

      <Container maxW="6xl" py="5rem">
        <VStack align="start" gap="1.5rem" maxW="55rem" position="relative">
          {/* Eyebrow */}
          <Text
            color="blue.300"
            fontSize="sm"
            fontWeight="semibold"
            letterSpacing="0.15rem"
          >
            SOFTWARE ENGINEER
          </Text>

          {/* Name */}
          <Heading
            as="h1"
            fontSize={{
              base: "4xl",
              sm: "5xl",
              md: "6xl",
              lg: "7xl",
            }}
            lineHeight="1"
            letterSpacing="tight"
            color="white"
          >
            Gaurav Dhuri
          </Heading>

          {/* Introduction */}
          <Text
            fontSize={{
              base: "xl",
              md: "2xl",
            }}
            color="whiteAlpha.700"
            maxW="48rem"
            lineHeight="1.5"
          >
            I build reliable and accessible web applications with{" "}
            <Text as="span" color="white">
              React, TypeScript and Node.js
            </Text>
            .
          </Text>

          {/* Experience */}
          <Text color="whiteAlpha.500" fontSize="md">
            4+ years of software engineering experience
          </Text>

          {/* CTA */}
          <HStack gap="1rem" pt="0.5rem" flexWrap="wrap">
            <Button
              as="a"
              href="#projects"
              size="lg"
              colorPalette="blue"
              px="1.75rem"
            >
              View Projects
            </Button>

            <Button
              as="a"
              href="/resume.pdf"
              target="_blank"
              size="lg"
              variant="outline"
              borderColor="whiteAlpha.400"
              color="white"
              px="1.75rem"
              _hover={{
                bg: "whiteAlpha.100",
                borderColor: "whiteAlpha.700",
              }}
            >
              Resume
            </Button>
          </HStack>

          {/* Social Links */}
          <HStack gap="1.5rem" pt="0.5rem">
            <Link
              href="https://github.com/GauravDhuri"
              target="_blank"
              color="whiteAlpha.500"
              fontSize="sm"
              _hover={{
                color: "white",
                textDecoration: "none",
              }}
            >
              GitHub ↗
            </Link>

            <Link
              href="https://www.linkedin.com/in/gaurav-dhuri/"
              target="_blank"
              color="whiteAlpha.500"
              fontSize="sm"
              _hover={{
                color: "white",
                textDecoration: "none",
              }}
            >
              LinkedIn ↗
            </Link>

            <Link
              href="mailto:dhuriofficial@example.com"
              color="whiteAlpha.500"
              fontSize="sm"
              _hover={{
                color: "white",
                textDecoration: "none",
              }}
            >
              Email ↗
            </Link>
          </HStack>

          {/* Technology strip */}
          <HStack
            gap="1rem"
            pt="2.5rem"
            color="whiteAlpha.400"
            fontSize="sm"
            flexWrap="wrap"
          >
            <Text>React</Text>
            <Text>•</Text>
            <Text>TypeScript</Text>
            <Text>•</Text>
            <Text>Node.js</Text>
            <Text>•</Text>
            <Text>MongoDB</Text>
            <Text>•</Text>
            <Text>Redis</Text>
          </HStack>
        </VStack>
      </Container>
    </Box>
  );
}
