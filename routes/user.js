const express = require("express");
const router = express.Router();
//express-router

const passport = require("passport");

//user model

const wrapAsync = require("../utils/wrapAsync");
//error handling imports

const userController=require("../controllers/user.js")

const {saveRedirectUrl}=require("../middleware")

router.route("/signup")
.get(userController.signupForm)
.post(
  wrapAsync(userController.signup),
)


router.route("/login")
.get( userController.loginForm)
.post(
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  wrapAsync(userController.login),
)
//passport.authenticate is a middleware used to authenticate user for login

//failureRedirect means at what page it will redirect of login fails due to various reasons
// failureFlash means flash message shall be shown in case of login failure



/* if we try to login directly from the login page, then isLoggedIn middleware is not triggered
so redirecturl is not saved there undefined, not directed to any page, therefore in case of 
direct logging in we need to check whether res.locals.redirectUrl is undefined
...if undefined store "/listings" in it  


*/

router.get("/logout", userController.logout);
//req.logout is a passport method to log user out which takes a callback

module.exports = router;
