import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  { ignores: ["output/**"] },
  ...nextVitals,
  ...nextTypescript,
];

export default eslintConfig;
