import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth2";
import { Strategy as githubStrategy } from "passport-github2";
passport.use(
  new GoogleStrategy(
    {
      clientID:
        "172995117574-60n90ki7cd974aur5br22akfg8q8b2qg.apps.googleusercontent.com",
      clientSecret: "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",
      callbackURL: "http://localhost:5000/auth/google/callback",
      passReqToCallback: true,
    },
    (req, accessToken, refreshToken, profile, done) => {
      return done(null, profile);
    }
  )
);

passport.use(
  new githubStrategy(
    {
      clientID: "Ov23liEs3A1lZTxj07Px",
      clientSecret: "3c6658d400e942672df76d1cc738340474228899",
      callbackURL: "http://localhost:5000/auth/github/callback",
    },
    (accessToken, refreshToken, profile, done) => {
      return done(null, profile);
    }
  )
);
