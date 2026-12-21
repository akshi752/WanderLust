if(process.env.NODE_ENV!="production"){
require("dotenv").config()
}


const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 8080;
const ejs = require("ejs");
const dbUrl=process.env.ATLASDB_URL;

const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError=require("./utils/ExpressError")
const session=require("express-session")
const MongoStore = require("connect-mongo").default;

const flash=require('connect-flash')

const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js")


const store=MongoStore.create({
  mongoUrl:dbUrl,
  crypto:{
    secret:process.env.SECRET,

  },
  touchAfter:24*3600,
});
store.on("error",()=>{
  console.log("error in MONGO SESSION STORE ",err)
})
const sessionOptions={
  store:store,
  secret:process.env.SECRET,
  resave:false,
  saveUninitialized:true,
  cookie:{
    expires:Date.now()+7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
    httpOnly:true
  }
}


app.use(session(sessionOptions))
app.use(flash())
passport.use(new LocalStrategy(User.authenticate()))

passport.serializeUser(User.serializeUser())
//stores all info related to user in the session
passport.deserializeUser(User.deserializeUser())
//removes all info related to user in the session when the user logs out session

//passport uses session
app.use(passport.initialize());
app.use(passport.session())

// app.get("/demoUser",async(req,res)=>{
//   let demoUser=new User({
//     email:"demoUser@gmail.com",
//     username:"demoUser",

//   });
//   let registeredUser=await User.register(demoUser,"password");
//   res.send(registeredUser)

// })
// register is static function which saves the user with its password



app.use((req,res,next)=>{
  res.locals.success=req.flash("success");
  res.locals.error=req.flash("error")
  res.locals.currUser=req.user;
  next();
})

const listingRouter=require("./routes/listings.js")
const reviewRouter=require("./routes/reviews.js")
const userRouter=require("./routes/user.js")
 
app.use(express.json());
app.engine("ejs", ejsMate);
app.use(methodOverride("_method"));

const path = require("path");
app.set("view engine", "ejs");
//for static files like css and js logic
app.use(express.static(path.join(__dirname, "/public")));
app.set("views", path.join(__dirname, "views"));

// for parsing of the data in the request url
app.use(express.urlencoded({ extended: true }));
async function main() {
  await mongoose.connect(dbUrl);
}
main()
  .then(() => {
    console.log("connected to mongodb");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});


app.use("/listings",listingRouter)

app.use("/listings/:id/reviews",reviewRouter)

app.use("/",userRouter)






















//for the paths not matching above
app.all("/{*any}",(req,res,next)=>{
next(new ExpressError(404,"page not found!!"))
})

//error handling middleware
app.use((err, req, res, next) => {
  let { status = 500, message = "any error occured" } = err;
  console.log(err);
  res.status(status).render("error.ejs",{message})
});


//status code 400 is for bad request which means client has not sent the data/request properly 



