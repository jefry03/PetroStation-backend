const Review = require('../models/review')
const Station = require('../models/Station')
// post / stations
async function createStation(req, res) {
    try {
        const newStation = await Station.create({
            name: req.body.name,
            area: req.body.area,
            Governorate:req.body.Governorate ,
            Street:req.body.Street ,
            block: req.body.block,
            latitude: req.body.latitude,
            longitude: req.body.longitude,
            openingHours: req.body.openingHours ,
            image: req.file ? `/uploads/${req.file.filename}` : ''
        })

        return res.status(201).json(newStation)
    } catch (error) {
        return res.status(400).json({ error: error.message })
    }
}

async function getAllStations(req, res) {
    try {
        const allstations = await Station.find()
        return res.status(200).json(allstations)
   } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

async function getStationById(req,res) {
  try {
    const foundStation = await Station.findById(req.params.StationId);
    if (!foundStation) return res.status(404).json({ message: "Station Not Found" });
    res.status(200).json(foundStation);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

async function updateStation(req,res){
  try {
    const { name, area ,  Governorate , Street ,  block , latitude ,  longitude , openingHours  } = req.body;
    const updateData = {
      name,
      area,
      Governorate,
      Street,
      block,
      latitude,
      longitude,
      openingHours
    };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const updatedStation = await Station.findByIdAndUpdate(
      req.params.StationId,
      updateData,
      { returnDocument: "after", runValidators: true },
    );

    if (!updatedStation) {
      return res.status(404).json({ message: "station Not Found" });
    }
    res.status(200).json(updatedStation);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }

    if (err.code === 11000) {
      return res
        .status(409)
        .json({ message: "station with this name already exists" });
    }
    console.log(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

async function deleteStation(req,res){
  try {
    const deletedStation = await Station.findByIdAndDelete(req.params.StationId);
    if (!deletedStation) {
      return res.status(404).json({ message: "station Not Found" });
    }
    res.sendStatus(204);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}


module.exports = { createStation, getAllStations , getStationById , updateStation , deleteStation}