// jest.config.ts
import type { Config } from '@jest/types';

const config: Config.InitialOptions = {
  preset: 'ts-jest',
  testEnvironment: 'node', // o 'jsdom' si estás testeando React
  testMatch: ['**/*.test.ts'], // o '**/*.test.tsx' si hay JSX
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
};

export default config;
