const Review = require('../models/review')

async function createReview(req, res) {
    try {
        const newReview = await Review.create({
            rating: req.body.rating,
            comment: req.body.comment,
            user: req.user._id,
            station:req.params.StationId
        })

        return res.status(201).json(newReview)
    } catch (error) {
        return res.status(400).json({ error: error.message })
    }
}

async function getAllReview(req, res) {
    try {
        const allReviews = await Review.find()
        return res.status(200).json(allReviews)
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: "Internal Server Error" })
    }
}
async function getReviewById(req,res) {
  try {
    const foundReview  = await Review.findById(req.params.ReviewId);
    if (!foundReview) return res.status(404).json({ message: "review  Not Found" });
    res.status(200).json(foundReview);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
async function updateReview(req, res) {
    try {
        const { rating, comment } = req.body;
        const updatedReview = await Review.findByIdAndUpdate(
            req.params.ReviewId,
            { rating, comment },
            { returnDocument: "after", runValidators: true }
        );

        if (!updatedReview) {
            return res.status(404).json({ message: "Review Not Found" });
        }

        return res.status(200).json(updatedReview);
    } catch (err) {
        if (err.name === "ValidationError") {
            return res.status(400).json({ message: err.message });
        }

        if (err.code === 11000) {
            return res
                .status(409)
                .json({ message: "Review with this data already exists" });
        }

        console.log(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}
async function deleteReview(req,res){
  try {
    const deletedReview = await Review.findByIdAndDelete(req.params.ReviewId);
    if (!deletedReview) {
      return res.status(404).json({ message: "review  Not Found" });
    }
    res.sendStatus(204);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

module.exports = { createReview, getAllReview, getReviewById , updateReview , deleteReview }
