const router =require('express').Router();
const verifyToken = require("../middleware/verifyToken");
const ReviewController = require('../controllers/review.controller')


router.post('/:StationId' , verifyToken , ReviewController.createReview)
router.get('/station/:StationId', verifyToken ,  ReviewController.getAllReview)
router.get('/:ReviewId' , verifyToken , ReviewController.getReviewById )
router.put('/:ReviewId' , verifyToken , ReviewController.updateReview )
router.delete('/:ReviewId' , verifyToken , ReviewController.deleteReview )


module.exports = router;