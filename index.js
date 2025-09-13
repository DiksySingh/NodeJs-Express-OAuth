require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./db/db");
const middlewareConfig = require("./middlewares/middlewares");
const passport = require("passport");
const session = require("express-session");
require("./helpers/auth");


const PORT = process.env.PORT;
const MONGO_URL = process.env.MONGO_URL;

middlewareConfig(app);

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);
app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req, res) => {
  if (req.user) {
    // user is logged in
    res.send(`Hello ${req.user.name} <a href="/logout">Logout</a>`);
  } else {
    // user not logged in
    res.send(`<a href="/auth/google">Login with Google</a>`);
  }
});


// Step 1: Trigger Google login
app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"], prompt: "select_account" })
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("/"); // <-- redirects to homepage where you show login/logout link
  }
);

// logout route
app.get("/logout", (req, res, next) => {
  // Passport logout
  req.logout(function(err) {
    if (err) return next(err);

    // Destroy session completely
    req.session.destroy((err) => {
      if (err) return next(err);

      // Clear cookie
      res.clearCookie("connect.sid");

      // Redirect to homepage/login
      res.redirect("/"); // <-- this will show your login page
    });
  });
});


connectDB(MONGO_URL)
  .then(() => {
    console.log("MongoDB Connection Successful");
    app.listen(PORT, () => {
      console.log(`Server listening at port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Unsuccessful: ", error.message);
    process.exit(1);
  });
