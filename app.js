import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./auth.js";
import passport from "passport";
import main from "./deepseek.js";
import serverless from "serverless-http";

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

// ai route
app.get("/ai", async (req, res) => {
  const text = await main();
  res.send(text);
});

export const handler = serverless(app);
