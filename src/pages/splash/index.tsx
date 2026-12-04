import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { keyframes } from "@emotion/react";
import { Box, Center, Image, Text, VStack } from "@chakra-ui/react";
import textLogo from "../../assets/TextOnlyLogo.png";

const SPLASH_DURATION = 4500000; // milissegundos
const FADE_OUT = 700;

const MESSAGES = [
    "iniciando o app...",
    "preparando seu ambiente...",
    "carregando recursos...",
    "quase lá...",
];

// Cores de apoio (troque aqui para mudar o clima da tela toda)
const DOTS = ["brand.400", "teal.300", "cyan.300"];
const BLOBS = [
    { color: "brand.500", size: "460px", top: "-12%", left: "-8%", opacity: 0.13, duration: "6s" },
    { color: "teal.400", size: "420px", bottom: "-14%", right: "-6%", opacity: 0.12, duration: "10s" },
    { color: "cyan.300", size: "300px", top: "45%", right: "22%", opacity: 0.07, duration: "15s" },
];

const drift = keyframes`
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(40px, -30px) scale(1.20); }
`;
const bounce = keyframes`
    0%, 80%, 100% { transform: translateY(0); opacity: 0.45; }
    40% { transform: translateY(-9px); opacity: 1; }
`;
const fadeUp = keyframes`
    from { opacity: 0; transform: translateY(10px); }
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
            transform={leaving ? "scale(1.03)" : "scale(1)"}
            transition={`opacity ${FADE_OUT}ms ease, transform ${FADE_OUT}ms ease`}
        >
            {/* Manchas de cor suaves */}
            {BLOBS.map((b, i) => (
                <Box
                    key={i}
                    position="absolute"
                    top={b.top}
                    left={b.left}
                    bottom={b.bottom}
                    right={b.right}
                    boxSize={b.size}
                    borderRadius="full"
                    bg={b.color}
                    opacity={b.opacity}
                    filter="blur(120px)"
                    animation={`${drift} ${b.duration} ease-in-out infinite`}
                />
            ))}

            {/* Conteúdo */}
            <VStack gap="12" position="relative" zIndex={1} px="6">
                {/* Cartão da logo */}
                
                    <Image
                        src={textLogo}
                        alt="MyDrill"
                        w="150px"
                        h="auto"
                        maxH="80px"
                        objectFit="contain"
                        animation={`${fadeUp} 0.8s ease both`}
                    />

                {/* Pontinhos + mensagem */}
                <VStack gap="4" animation={`${fadeUp} 0.8s ease 0.4s both`}>
                    <Box display="flex" gap="2.5">
                        {DOTS.map((color, i) => (
                            <Box
                                key={i}
                                boxSize="10px"
                                borderRadius="full"
                                bg={color}
                                animation={`${bounce} 1.3s ease-in-out ${i * 0.16}s infinite`}
                            />
                        ))}
                    </Box>
                    <Text
                        key={messageIndex}
                        color="fg.muted"
                        fontSize="sm"
                        letterSpacing="0.08em"
                        animation={`${fadeUp} 0.4s ease both`}
                    >
                        {MESSAGES[messageIndex]}
                    </Text>
                </VStack>
            </VStack>
        </Center>
    );
}