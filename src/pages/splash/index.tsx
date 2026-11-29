import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { keyframes } from "@emotion/react";
import { Box, Center, Heading, Image, Text, VStack } from "@chakra-ui/react";
import textLogo from "../../assets/TextOnlyLogo.png";

const SPLASH_DURATION = 8000; // milissegundos
const FADE_OUT = 900;

const MESSAGES = [
    "Iniciando o app...",
    "Preparando seu ambiente...",
    "Carregando recursos...",
    "Quase lá...",
];

const spin = keyframes`
    to { transform: rotate(360deg); }
`;
const spinReverse = keyframes`
    to { transform: rotate(-360deg); }
`;
const pulse = keyframes`
    0%, 100% { opacity: 0.35; transform: scale(1); }
    50% { opacity: 0.75; transform: scale(1.15); }
`;
const float = keyframes`
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
`;
const fill = keyframes`
    from { width: 0%; }
    to { width: 100%; }
`;
const drift = keyframes`
    0%, 100% { transform: translate(0, 0); }
    50% { transform: translate(30px, -20px); }
`;
const fadeUp = keyframes`
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
`;

export default function Splash() {
    const navigate = useNavigate();
    const [messageIndex, setMessageIndex] = useState(0);
    const [leaving, setLeaving] = useState(false);

    // Redireciona com fade-out no final
    useEffect(() => {
        const fadeTimer = setTimeout(() => setLeaving(true), SPLASH_DURATION - FADE_OUT);
        const navTimer = setTimeout(() => {
            navigate("/home", { replace: true });
        }, SPLASH_DURATION);

        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(navTimer);
        };
    }, [navigate]);

    // Troca a mensagem de status
    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex((i) => Math.min(i + 1, MESSAGES.length - 1));
        }, SPLASH_DURATION / MESSAGES.length);

        return () => clearInterval(interval);
    }, []);

    return (
        <Center
            h="100vh"
            bg="bg"
            position="relative"
            overflow="hidden"
            opacity={leaving ? 0 : 1}
            transition={`opacity ${FADE_OUT}ms ease`}
        >
            {/* Grade de fundo, esmaecida nas bordas */}
            <Box
                position="absolute"
                inset="0"
                opacity={0.5}
                backgroundImage="linear-gradient(var(--chakra-colors-gray-800) 1px, transparent 1px), linear-gradient(90deg, var(--chakra-colors-gray-800) 1px, transparent 1px)"
                backgroundSize="48px 48px"
                maskImage="radial-gradient(ellipse at center, black 20%, transparent 70%)"
            />

            {/* Brilhos coloridos */}
            <Box
                position="absolute"
                top="-10%"
                left="-5%"
                boxSize="420px"
                borderRadius="full"
                bg="brand.500"
                opacity={0.14}
                filter="blur(110px)"
                animation={`${drift} 9s ease-in-out infinite`}
            />
            <Box
                position="absolute"
                bottom="-15%"
                right="-5%"
                boxSize="460px"
                borderRadius="full"
                bg="brand.700"
                opacity={0.22}
                filter="blur(120px)"
                animation={`${drift} 11s ease-in-out infinite reverse`}
            />
            <Box
                position="absolute"
                top="40%"
                right="25%"
                boxSize="260px"
                borderRadius="full"
                bg="brand.300"
                opacity={0.08}
                filter="blur(100px)"
            />

            {/* Conteúdo */}
            <VStack gap="10" position="relative" zIndex={1} px="6">
                {/* Logo com anéis */}
                <Box
                    position="relative"
                    boxSize="190px"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    animation={`${float} 4s ease-in-out infinite`}
                >
                    {/* Aura */}
                    <Box
                        position="absolute"
                        boxSize="150px"
                        borderRadius="full"
                        bg="brand.500"
                        filter="blur(45px)"
                        animation={`${pulse} 2.4s ease-in-out infinite`}
                    />
                    {/* Anel externo (verde) */}
                    <Box
                        position="absolute"
                        inset="0"
                        borderRadius="full"
                        borderWidth="2px"
                        borderColor="transparent"
                        borderTopColor="brand.500"
                        borderRightColor="brand.500/40"
                        animation={`${spin} 2.2s linear infinite`}
                    />
                    {/* Anel interno (roxo) */}
                    <Box
                        position="absolute"
                        inset="14px"
                        borderRadius="full"
                        borderWidth="2px"
                        borderColor="transparent"
                        borderBottomColor="brand.700"
                        borderLeftColor="brand.700/40"
                        animation={`${spinReverse} 3.2s linear infinite`}
                    />
                    <Image
                        src={textLogo}
                        alt="MyDrill"
                        boxSize="100px"
                        objectFit="contain"
                        position="relative"
                    />
                </Box>

                {/* Nome com gradiente */}
                <VStack gap="2" animation={`${fadeUp} 0.9s ease both`}>
                    <Heading
                        size="4xl"
                        letterSpacing="tight"
                        fontWeight="extrabold"
                        bgGradient="to-r"
                        gradientFrom="brand.600"
                        gradientVia="brand.500"
                        gradientTo="brand.300"
                        bgClip="text"
                        color="transparent"
                    >
                        MyDrill
                    </Heading>
                    <Text color="fg.subtle" letterSpacing="0.3em" textTransform="uppercase" fontSize="xs">
                        Bem-vindo
                    </Text>
                </VStack>

                {/* Progresso */}
                <VStack gap="3" w="260px">
                    <Box w="full" h="4px" bg="gray.800" borderRadius="full" overflow="hidden">
                        <Box
                            h="full"
                            borderRadius="full"
                            bgGradient="to-r"
                            gradientFrom="brand.500"
                            gradientTo="cyan.300"
                            boxShadow="0 0 12px var(--chakra-colors-brand-500)"
                            animation={`${fill} ${SPLASH_DURATION}ms cubic-bezier(0.4, 0, 0.2, 1) forwards`}
                        />
                    </Box>
                    <Text key={messageIndex} color="fg.muted" fontSize="sm" animation={`${fadeUp} 0.4s ease both`}>
                        {MESSAGES[messageIndex]}
                    </Text>
                </VStack>
            </VStack>
        </Center>
    );
}