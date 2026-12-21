const express=require("express")
const router=express.Router({mergeParams:true});
// mergeParams: true allows a child router to access parameters from its parent route.
//here needed because we have not used listing id in main url here but it is present in parent url

const wrapAsync = require("../utils/wrapAsync");
const {isReviewAuthor}=require("../middleware")

let {validateReview,isLoggedIn}=require("../middleware.js")
let reviewController=require("../controllers/reviews.js")


// for reviews 
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview))

//deleting review
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.deleteReview))




module.exports=router;



