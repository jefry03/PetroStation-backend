const router =requir('express').Router();
const StationController = require ('../controllers/station.controller')
const verifyToken = require('../middleware/verifyToken')
router.post('/' , verifyToken , StationController.createStation)


module.exports = router;