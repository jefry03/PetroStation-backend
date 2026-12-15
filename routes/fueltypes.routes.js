const router =require('express').Router();
const verifyToken = require("../middleware/verifyToken");
const fuelTypesController = require('../controllers/fueltypes.controller');
const isAdmin = require('../middleware/isAdmin');

router.post('/:StationId' , verifyToken , isAdmin, fuelTypesController.CreateFuelTypes)
router.get('/:StationId' , verifyToken , fuelTypesController.getAllFuelTypes)
router.get('/:StationId' , verifyToken ,  fuelTypesController.getFuelTypesById)
router.put('/:serviceId' , verifyToken , fuelTypesController.updateFuelTypes )
router.delete('/:StationId' , verifyToken , fuelTypesController.deleteFuelTypes)



module.exports = router