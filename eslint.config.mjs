import js from "@eslint/js";
import tseslint from "typescript-eslint";
import security from "eslint-plugin-security";
export default [
  { ignores: ["node_modules/**", ".expo/**", "dist/**", "jest.config.js"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  security.configs.recommended,
];
