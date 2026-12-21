const express=require("express")
const router=express.Router();


const wrapAsync = require("../utils/wrapAsync");

const {isLoggedIn,isOwner,validateListing}=require("../middleware")
const listingController=require("../controllers/listings")

//using multer for parsing of files
const multer=require("multer")
const {storage}=require("../cloudConfig")
/*multer will get the files and automatically store them in uploads folder
although it is temporary storing as we will store it on third party service instead*/
// const upload=multer({dest:"uploads/"})

const upload=multer({storage})

router.route("/")
.get( wrapAsync(listingController.index))
.post(isLoggedIn,
    validateListing,
    upload.single('listing[image]'),
    
  wrapAsync(listingController.newListing),
)



//create route
router.get("/add", isLoggedIn,listingController.create);



router.route("/:id")
.get(wrapAsync(listingController.show))
.put(isLoggedIn,isOwner,validateListing,upload.single("listing[image]"),
wrapAsync(listingController.editedListing))
.delete(isLoggedIn,isOwner, wrapAsync(listingController.delete))








//edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync( listingController.edit));





module.exports=router;