const router =require('express').Router();
const verifyToken = require("../middleware/verifyToken");
const StationController = require('../controllers/station.controller')
router.post('/' , verifyToken , StationController.createStation)
router.get('/' , verifyToken ,  StationController.getAllStations )
router.get('/:StationId' , verifyToken , StationController.getStationById)
router.put('/:StationId' , verifyToken , StationController.updateStation)
router.delete('/:StationId', verifyToken , StationController.deleteStation)  

module.exports = router;