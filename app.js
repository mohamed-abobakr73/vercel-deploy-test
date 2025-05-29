import express from "express";
import cors from "cors";
import passport from "passport";
import "./auth.js"; // your passport strategies
import main from "./deepseek.js";
import serverless from "serverless-http";

const app = express();

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

app.get("/", (req, res) => {
  res.send("<h1>Welcome to my first deployed app");
});

app.get("/auth", (req, res) => {
  res.send("<a href='/auth/github'>Login with github</a>");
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
    // Must send response or redirect!
    res.redirect("/auth-success"); // example
  }
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/auth" }),
  (req, res) => {
    console.log(req.user);
    res.redirect("/auth-success"); // example
  }
);

app.get("/ai", async (req, res) => {
  try {
    console.log("hit ai route");
    const text = await main();
    res.send(text);
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
});

// Export handler for Vercel serverless function
app.listen(5000, () => console.log("Server running on port 5000"));
