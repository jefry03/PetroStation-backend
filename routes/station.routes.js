const router =require('express').Router();
const verifyToken = require("../middleware/verifyToken");
const StationController = require('../controllers/station.controller')
router.post('/' , verifyToken , StationController.createStation)


module.exports = router;