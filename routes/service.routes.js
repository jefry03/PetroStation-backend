const router =require('express').Router();
const verifyToken = require("../middleware/verifyToken");
const ServicesController = require('../controllers/Services.controller')


router.post('/:StationId' , verifyToken , ServicesController.CreateServices)



module.exports = router;