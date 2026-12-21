const Listing=require("./models/listing")
const Review=require("./models/review")
const ExpressError=require("./utils/ExpressError")
const {listingSchema,reviewSchema}=require("./schema");

module.exports.isLoggedIn=(req,res,next)=>{
if(!req.isAuthenticated()){
    //save redirect url
    if (req.method === "DELETE") {
            req.session.redirectUrl = `/listings/${req.params.id}`;
    }else{
    req.session.redirectUrl=req.originalUrl;
    }
    req.flash("error","you must be logged in!");
    return res.redirect("/login")
  }
next();
}

module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
    res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
}


/*for convenience of the user and better website look,
we wanted that if user wants to go to suppose edit page,
and user is not logged in then first user will login then redirected to that page only to
which the user was willing to move that is to originalUrl,
we store it in locals since after login passport makes new session so old
req.session.redirecturl info is wiped off


*/

module.exports.isOwner=async(req,res,next)=>{
     const { id } = req.params;
      let listing=await Listing.findById(id);
      if(!listing.owner._id.equals(res.locals.currUser._id)){
        
        req.flash("error","You are not the owner of this listing!")
        return res.redirect(`/listings/${id}`)
    
      }
      next()


}

//passing joi schema validation as middleware function 
module.exports.validateListing=(req,res,next)=>{
  let {error}=listingSchema.validate(req.body);
  if(error){
    let errmessg=error.details.map((el)=>el.message).join(',');
    console.log(errmessg);
    throw new ExpressError(400,errmessg);
  }else{
    next();
  }
}
module.exports.validateReview=(req,res,next)=>{
  let {error}=reviewSchema.validate(req.body);
  if(error){
    let errmessg=error.details.map((el)=>el.message).join(',');
    console.log(errmessg);
    throw new ExpressError(400,errmessg);
  }else{
    next();
  }
}
module.exports.isReviewAuthor=async(req,res,next)=>{
    let{id,reviewId}=req.params;
    let review=await Review.findById(reviewId);
    if(!req.user._id.equals(review.author._id)){
    req.flash("error","You are not the author of this review")
    return res.redirect(`/listings/${id}`)
    }
    next()
}