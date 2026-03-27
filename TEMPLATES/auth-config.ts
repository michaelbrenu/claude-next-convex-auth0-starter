import { defineAuth } from "convex/server";
import { auth0 } from "convex/auth0";

export const { auth } = defineAuth({
  providers: [auth0({
    clientId: process.env.AUTH0_CLIENT_ID!,
    clientSecret: process.env.AUTH0_CLIENT_SECRET!,
    domain: process.env.AUTH0_DOMAIN!,
  })],
});
