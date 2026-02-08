import type { Config } from "jest";

const config: Config = {
  // Usa ts-jest para entender TypeScript
  preset: "ts-jest",

  // Simula un navegador en memoria
  testEnvironment: "jsdom",

  // Dónde buscar los tests
  roots: ["<rootDir>/src"],

  // Patrón para encontrar archivos de test
  testMatch: ["**/*.test.tsx", "**/*.test.ts"],

  // Cómo manejar imports de CSS en los tests
  moduleNameMapper: {
    "\\.(css|less|scss)$": "identity-obj-proxy",
  },

  // Configuración extra después de que Jest inicia
  setupFilesAfterEnv: ["@testing-library/jest-dom"],
};

export default config;
