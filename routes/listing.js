const express = require("express");
const router =express.Router();
const wrapAsync =require("../utils/wrapAsync.js");

const Listing =require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing,isReviewAuthor,} =require("../middleware.js");





//index Route
router.get("/",wrapAsync(async (req,res)=>{
    const allListings = await Listing.find({});
    res.render("listings/index",{allListings});
}));

//New Route
router.get("/new",isLoggedIn,(req,res)=>{
    
    res.render("listings/new.ejs");
});

//show route
router.get("/:id",wrapAsync(async(req,res)=>{
    let {id}=req.params;
    const listing = await Listing.findById(id)
    .populate({path:"reviews",
        populate:{
        path:"author",
    },
    })
    .populate("owner");
    if(!listing){
        req.flash("error","Listing you requested for does not exist!")
        return res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs",{listing});
    
}));

//Create Route
router.post("/",
    isLoggedIn,
    validateListing,
    wrapAsync(async(req,res,next)=>{
    
    const newListing=new Listing(req.body.listing);
    newListing.owner=req.user._id;
    await newListing.save();
    req.flash("success","New Listing created!");
    res.redirect("/listings");
    
}));



//edit Route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
    let {id}=req.params;
    const listing = await Listing.findById(id);  
    if(!listing){
        req.flash("error","Listing you requested for does not exist!")
        return res.redirect("/listings");
    }
    res.render("listings/edit.ejs",{listing});
}));

//Update Route
router.put("/:id",isLoggedIn,
    validateListing,
    isOwner,
    wrapAsync(async (req,res)=>{
    
    
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    req.flash("success","listing Updated!");
    res.redirect(`/listings/${id}`);
}));

//Delete Route
router.delete("/:reviewId",isLoggedIn,
    isReviewAuthor,
    isOwner,wrapAsync(async (req,res)=>{
    let {id}=req.params;
    let deleteListing=await Listing.findByIdAndDelete(id);
    console.log(deleteListing);
    req.flash("success","New Listing deleted!");
    res.redirect("/listings");
}));

module.exports = router;