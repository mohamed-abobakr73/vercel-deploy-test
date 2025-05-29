import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./auth.js";
import passport from "passport";
import main from "./deepseek.js";

const app = express();

dotenv.config(); // To read from env files.

app.use(cors()); // To enable cors for all website and this should be modified on production.

app.use(express.json()); // Parsing request body to json format.
app.use(passport.initialize());
app.get("/auth", (req, res) => {
  res.send("<a href='/auth/github'>Login with google</a>");
});

app.get(
  "/auth/google",
  passport.authenticate("google", {
    session: false,
    scope: ["email", "profile"],
  })
);

app.get(
  "/auth/github",
  passport.authenticate("github", {
    session: false,
    scope: ["email", "profile"],
  })
);

app.get(
  "/auth/github/callback",
  passport.authenticate("github", { session: false, failureRedirect: "/auth" }),
  (req, res) => {
    console.log(req.user);
  }
);
app.get(
  "/auth/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/auth" }),
  (req, res) => {
    console.log(req.user);
  }
);

app.get("/ai", async (req, res) => {
  const text = await main();
  res.send(text);
});

import LinkedInApiClient from "linkedin-api-client";

// Replace with your actual API credentials
const config = {
  clientId: "78juehecmx4gwk",
  clientSecret: "WPL_AP1.u9S6oRWKgNoAZ33a.+LyNNg==",
  redirectUri: "https://www.google.com",
};

const client = new LinkedInApiClient(config);

// Example: Fetch posts using their URNs
async function fetchPosts(postUrns) {
  try {
    const test = await client.finder;
    const response = await client.posts.getPosts(postUrns, {
      projection: ["id", "text", "author"],
    });
    console.log(response);
  } catch (error) {
    console.error("Error fetching posts:", error);
  }
}

// Example usage
const postUrns = ["urn:li:share:123456789", "urn:li:share:987654321"];
fetchPosts(postUrns);

app.listen(process.env.PORT, () => {
  console.log("listening on port 5000");
});
