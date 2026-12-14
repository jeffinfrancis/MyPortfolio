
import { defineConfig } from "cypress";
import dotenv from "dotenv";
import path from "node:path";

const envPath = path.resolve(process.cwd(), ".env.cypress");

const result = dotenv.config({ path: envPath });

if (result.error) {
  throw new Error(
    `Could not load Cypress environment file: ${envPath}`
  );
}

const requiredVariables = [
  "ADMIN_EMAIL",
  "ADMIN_PASSWORD",
  "GUEST_EMAIL",
  "GUEST_PASSWORD",
];

const missingVariables = requiredVariables.filter(
  (key) => !process.env[key]
);

if (missingVariables.length > 0) {
  throw new Error(
    `Missing Cypress environment variables: ${missingVariables.join(", ")}`
  );
}

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    specPattern: "cypress/e2e/**/*.cy.ts",
    supportFile: false,
    video: true,
    screenshotOnRunFailure: true,
  },

  env: {
    adminEmail: process.env.ADMIN_EMAIL,
    adminPassword: process.env.ADMIN_PASSWORD,
    guestEmail: process.env.GUEST_EMAIL,
    guestPassword: process.env.GUEST_PASSWORD,
  },
});
