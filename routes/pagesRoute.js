const express = require("express");
const router = express.Router();
const booksController = require("../controllers/booksController.js");
const { wrapAsync } = require("../middlewares/wrapAsync.js");

// landing page 
router.get("/", wrapAsync(booksController.index));

// contact page
router.get("/contact", (req, res) => {
    res.render("pages/contact", { pageStyle: "pages" });
});

// help page
router.get("/help", (req, res) => {
    res.render("pages/help", { pageStyle: "pages" });
});

/// terms page
router.get("/terms", (req, res) => {
    res.render("pages/terms", { pageStyle: "pages" });
});

// privacy page
router.get("/privacy", (req, res) => {
    res.render("pages/privacy", { pageStyle: "pages" });
});

// about page
router.get("/about", (req, res) => {
    res.render("pages/about", { pageStyle: "pages" });
});

// POST contact 
router.post("/contact", (req, res) => {
    // no DB, no email — just feedback
    req.flash("success", "Thanks for contacting us. We'll get back to you soon.");
    res.redirect("/contact");
});

module.exports = router;
