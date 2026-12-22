const User = require("../models/userSchema.js");
const { BOOK_CARD_FIELDS } = require("../utils/bookCard.js");

module.exports.myBooks = async (req, res) => {
    let user = await User.findById(req.user._id).select("myBooks").populate({ path: "myBooks", select: BOOK_CARD_FIELDS }).lean();
    res.render("books/index", { books: user.myBooks, pageStyle: "index", heading: "My Books" })
}
