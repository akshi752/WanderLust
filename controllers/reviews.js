const Review=require("../models/review")
const Listing=require("../models/listing.js")


module.exports.createReview=async(req,res)=>{
  const {id}=req.params;
  const review=new Review(req.body.review);
  review.author=req.user._id;
  await review.save();
  const listing=await Listing.findById(id);
  listing.reviews.push(review);
  await listing.save();//whenever a change in existing db ...always save 
  req.flash("success","new Review created")
  res.redirect(`/listings/${id}`);

}

module.exports.deleteReview=async(req,res)=>{
  let {id,reviewId}=req.params;
  await Review.findByIdAndDelete(reviewId);
  await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}})
  req.flash("success","Review deleted")
  res.redirect(`/listings/${id}`)
}
