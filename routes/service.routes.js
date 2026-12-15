const router =require('express').Router();
const verifyToken = require("../middleware/verifyToken");
const ServicesController = require('../controllers/Services.controller')


router.post('/:StationId' , verifyToken , ServicesController.CreateServices)
router.get('/:StationId' , verifyToken , ServicesController.getAllServices)
router.get('/:StationId' , verifyToken ,  ServicesController.getServiceById)
router.put('/:serviceId' , verifyToken , ServicesController.updateService )
router.delete('/:StationId' , verifyToken , ServicesController.deleteService)


module.exports = router;