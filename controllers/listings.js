const Listing = require("../models/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding')
const mapToken=process.env.MAP_TOKEN
const geocodingClient = mbxGeocoding({ accessToken: mapToken});

module.exports.index = async (req, res, next) => {
  const listings = await Listing.find({});
  res.render("listings/index.ejs", { listings });
};

module.exports.create = (req, res, next) => {
  res.render("listings/create.ejs");
};

module.exports.show = async (req, res, next) => {
  const { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");
  if (!listing) {
    req.flash("error", "your listing does not exist");
    res.redirect("/listings");
  } else {
    res.render("listings/listing.ejs", { listing });
  }
};
//now since we need author associated with each review we need to do nested populate

module.exports.newListing = async (req, res, next) => {

  let response=await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1
})
  .send()



  let url = req.file.path;
  let filename = req.file.filename;
  //Joi schema error handling
  // const result=listingSchema.validate(req.body);
  // console.log(result);
  // if(result.error){
  //   next(new ExpressError(400,result.error));
  // }
  const listing = new Listing(req.body.listing);
  listing.owner = req.user._id;
  listing.image = { url, filename };
  listing.geometry=response.body.features[0].geometry
  await listing.save();
  req.flash("success", "new listing created successfully");
  res.redirect("/listings");
};
//req.user._id gives id of the current logged in user

module.exports.edit = async (req, res, next) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Your listing does not exist");
    res.redirect("/listings");
  } else {
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload/", "/upload/w_250/");
   // this works for cloudinary images

    res.render("listings/edit.ejs", { listing, originalImageUrl });
  }
};

module.exports.editedListing = async (req, res, next) => {
  const { id } = req.params;

  let listing = await Listing.findByIdAndUpdate(id, req.body.listing, {
    overwrite: true,
    runValidators: true,
  });
  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
  }
  //req.file exists only then if no file send through edit form then original image needs to be maintained as it is
  req.flash("success", "listing edited successfully");
  res.redirect(`/listings/${id}`);
};
/* to implement authorization we will first find listing and check whether curruser equals
listing owner then it can update otherwise no
*/

module.exports.delete = async (req, res, next) => {
  const { id } = req.params;

  await Listing.findByIdAndDelete(id);
  req.flash("success", "listing deleted successfully");
  res.redirect("/listings");
};
