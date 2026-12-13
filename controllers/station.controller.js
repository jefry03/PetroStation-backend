const Review = require('../models/review')
const Station = require('../models/Station')
// post / stations
async function createStation(req, res) {
    try {
        const newStation = await Station.create({
            name: req.body.name,
            area: req.body.area,
            block: req.body.block,
            latitude: req.body.latitude,
            longitude: req.body.longitude,
            openingHours: req.body.openingHours,
            owner:req.admin._id
        })

        return res.status(201).json(newStation)
    } catch (error) {
        return res.status(400).json({ error: error.message })
    }
}

module.exports = { createStation }