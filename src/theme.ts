import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const mix = (hex: string, withHex: string, amount: number) => {
    const a = hex.replace("#", "");
    const b = withHex.replace("#", "");
    const out = [0, 2, 4].map((i) => {
        const x = parseInt(a.slice(i, i + 2), 16);
        const y = parseInt(b.slice(i, i + 2), 16);
        return Math.round(x + (y - x) * amount).toString(16).padStart(2, "0");
    });
    return `#${out.join("")}`;
};

// Gera a escala 50-950 a partir da cor base (que fica no 500)
const makeScale = (base: string) => ({
    50: { value: mix(base, "#ffffff", 0.9) },
    100: { value: mix(base, "#ffffff", 0.8) },
    200: { value: mix(base, "#ffffff", 0.6) },
    300: { value: mix(base, "#ffffff", 0.4) },
    400: { value: mix(base, "#ffffff", 0.2) },
    500: { value: base },
    600: { value: mix(base, "#000000", 0.15) },
    700: { value: mix(base, "#000000", 0.3) },
    800: { value: mix(base, "#000000", 0.5) },
    900: { value: mix(base, "#000000", 0.65) },
    950: { value: mix(base, "#000000", 0.8) },
});

// Gera os semantic tokens que fazem colorPalette="nome" funcionar
const makePalette = (name: string) => ({
    contrast: { value: "{colors.gray.950}" },
    fg: { value: { _light: `{colors.${name}.700}`, _dark: `{colors.${name}.300}` } },
    subtle: { value: { _light: `{colors.${name}.100}`, _dark: `{colors.${name}.950}` } },
    muted: { value: { _light: `{colors.${name}.200}`, _dark: `{colors.${name}.900}` } },
    emphasized: { value: { _light: `{colors.${name}.300}`, _dark: `{colors.${name}.800}` } },
    solid: { value: `{colors.${name}.500}` },
    focusRing: { value: `{colors.${name}.500}` },
});

// Cores base (estilo Dracula, com azul e teal do One Dark)
const pastel = {
    purple: "#BD93F9",
    pink: "#FF79C6",
    cyan: "#8BE9FD",
    orange: "#FFB86C",
    yellow: "#F1FA8C",
    red: "#FF6E6E",
    blue: "#61AFEF",
    teal: "#56B6C2",
};
const pastelNames = Object.keys(pastel) as (keyof typeof pastel)[];

const config = defineConfig({
    theme: {
        tokens: {
            colors: {
                brand: { /* ... */ },
                gray: { /* ... */ },
                ...Object.fromEntries(pastelNames.map((n) => [n, makeScale(pastel[n])])),
            },
        },
        semanticTokens: {
            colors: {
                bg: { /* ... */ },
                fg: { /* ... */ },
                border: { /* ... */ },
                brand: { /* ... */ },
                ...Object.fromEntries(pastelNames.map((n) => [n, makePalette(n)])),
            },
        },
    },
    globalCss: {
        "html, body": {
            bg: "bg",
            color: "fg",
        },
    },
});

export const system = createSystem(defaultConfig, config);

