const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review=require("./review")
const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  image: {
    filename: {
      type: String,
    },
    url: {
      type: String,
      set: (v) =>
        v === "" ? "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" : v,
      default: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
  },
  price: {
    type: Number,
  },
  location: {
    type: String,
  },
  country: {
    type: String,
  },
  reviews:[
    {
      type:Schema.Types.ObjectId,
      ref:"Review"
    }
  ],
  owner:{
    type:Schema.Types.ObjectId,
    ref:"User"
  },
  geometry:{
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  }
});

//mongoose middleware after schema and before model 
// post middleware for deleting of listing
//cascading delete listing deleted all subsequent reviews shall also be deleted
listingSchema.post("findOneAndDelete",async(listing)=>{
  if(listing.reviews.length){
    await Review.deleteMany({_id:{$in:listing.reviews}})
  }
})

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
