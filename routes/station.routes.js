const router =require('express').Router();
const verifyToken = require("../middleware/verifyToken");
const isAdmin = require("../middleware/isAdmin")
const StationController = require('../controllers/station.controller')
const upload = require('../middleware/upload')
router.post('/' , verifyToken , isAdmin , upload.single('image') , StationController.createStation)
router.get('/' , verifyToken ,  StationController.getAllStations )
router.get('/:StationId' , verifyToken , StationController.getStationById)
router.put('/:StationId' , verifyToken , isAdmin ,upload.single('image') , StationController.updateStation)
router.delete('/:StationId', verifyToken , isAdmin , StationController.deleteStation)  

module.exports = router;