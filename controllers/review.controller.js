const Review = require('../models/review')

async function createReview(req, res) {
    try {
        const newReview = await Review.create({
            rating: req.body.rating,
            comment: req.body.comment,
            user: req.user._id,
            station: req.params.StationId
        });

        const populatedReview = await Review.findById(newReview._id)
            .populate('user', 'username');

        return res.status(201).json(populatedReview);

    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}

async function getAllReview(req, res) {
    try {
        const allReviews = await Review.find({
            station: req.params.StationId
        }).populate('user', 'username');

        return res.status(200).json(allReviews);

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}
async function getReviewById(req, res) {
    try {
        const foundReview = await Review.findById(req.params.ReviewId);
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

        const updatedReview = await Review.findOneAndUpdate(
            {
                _id: req.params.ReviewId,
                user: req.user._id
            },
            { rating, comment },
            { returnDocument: "after", runValidators: true }
        ).populate("user", "username");

        if (!updatedReview) {
            return res.status(404).json({
                message: "Review Not Found or Unauthorized"
            });
        }

        return res.status(200).json(updatedReview);

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}
async function deleteReview(req, res) {
    try {
        const deletedReview = await Review.findOneAndDelete({
            _id: req.params.ReviewId,
            user: req.user._id
        });

        if (!deletedReview) {
            return res.status(404).json({
                message: "Review Not Found or Unauthorized"
            });
        }

        return res.sendStatus(204);

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

module.exports = { createReview, getAllReview, getReviewById, updateReview, deleteReview }
