import { AuthConfig } from "convex/server";

export default {
  providers: [
    {
      domain: "https://immense-mudfish-27.clerk.accounts.dev",
      applicationID: "convex",
    },
  ]
} satisfies AuthConfig;