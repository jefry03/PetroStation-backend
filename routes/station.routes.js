const router =require('express').Router();
const verifyToken = require("../middleware/verifyToken");
const isAdmin = require("../middleware/isAdmin")
const StationController = require('../controllers/station.controller')
router.post('/' , verifyToken , isAdmin , StationController.createStation)
router.get('/' , verifyToken ,  StationController.getAllStations )
router.get('/:StationId' , verifyToken , StationController.getStationById)
router.put('/:StationId' , verifyToken , isAdmin ,StationController.updateStation)
router.delete('/:StationId', verifyToken , isAdmin , StationController.deleteStation)  

module.exports = router;