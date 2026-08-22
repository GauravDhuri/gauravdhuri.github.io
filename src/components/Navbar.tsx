import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Link,
  Text,
} from "@chakra-ui/react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <Box
      as="nav"
      position="sticky"
      top="0"
      zIndex="sticky"
      bg="blackAlpha.800"
      backdropFilter="blur(0.75rem)"
      borderBottom="1px solid"
      borderColor="whiteAlpha.200"
    >
      <Container maxW="6xl" py="1rem">
        <Flex align="center" justify="space-between">
          <Link href="/" _hover={{ textDecoration: "none" }}>
            <Text
              fontSize="xl"
              fontWeight="bold"
              letterSpacing="tight"
              color="white"
            >
              GD
              <Text as="span" color="blue.300">
                .
              </Text>
            </Text>
          </Link>

          <HStack gap="2rem" display={{ base: "none", md: "flex" }}>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                fontSize="sm"
                color="whiteAlpha.700"
                _hover={{
                  color: "white",
                  textDecoration: "none",
                }}
                transition="color 0.2s ease"
              >
                {item.label}
              </Link>
            ))}
          </HStack>

          <Button
            asChild
            size="sm"
            variant="outline"
            borderColor="whiteAlpha.400"
            color="white"
            _hover={{
              bg: "whiteAlpha.100",
              borderColor: "whiteAlpha.800",
            }}
          >
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </Button>
        </Flex>
      </Container>
    </Box>
  );
}
