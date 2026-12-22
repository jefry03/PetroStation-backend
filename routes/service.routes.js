const router =require('express').Router();
const verifyToken = require("../middleware/verifyToken");
const isAdmin = require("../middleware/isAdmin")
const ServicesController = require('../controllers/services.controller')


router.post('/:StationId' , verifyToken ,  isAdmin , ServicesController.CreateServices)
router.get('/:StationId' , verifyToken , ServicesController.getAllServices)
router.put('/:serviceId' , verifyToken ,  isAdmin , ServicesController.updateService )
router.delete('/:serviceId' , verifyToken ,  isAdmin , ServicesController.deleteService)


module.exports = router;