import { Button, Center, Flex, Heading } from "@chakra-ui/react";

export default function Home() {
    return (
        <Center h="100vh" bg="gray.50" _dark={{ bg: "gray.950" }} flexDirection="column" gap="4">
            <Heading color="pink">Home</Heading>
            <Button colorPalette="purple" onClick={() => console.log("Te amo!!!")}>
                Aperte
            </Button>
        </Center>
    );
}