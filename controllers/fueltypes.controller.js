const FuelTypes = require('../models/FuelTypes')



async function CreateFuelTypes(req, res) {
    try {
        const newFuelTypes = await FuelTypes.create({
            name: req.body.name,
            available: req.body.available,
            station: req.params.StationId
        })
        return res.status(201).json(newFuelTypes)
    } catch (error) {
        return res.status(400).json({ error: error.message })
    }
}


async function getAllFuelTypes(req, res) {
    try {
        const allFuelTypes = await FuelTypes.find({
            station: req.params.StationId
        });

        return res.status(200).json(allFuelTypes);
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

async function getFuelTypesById(req, res) {
    try {
        const foundFuelTypes = await FuelTypes.findById(req.params.FuelTypesId)
        if (!foundFuelTypes) return res.status(404).json({ message: "fuel types Not Found" });
        return res.status(200).json(foundFuelTypes);
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}
async function updateFuelTypes(req, res) {
    try {
        const { name, available } = req.body;
        const updatedFuelTypes = await FuelTypes.findByIdAndUpdate(
            req.params.FuelTypesId,
            { name, available },
            { returnDocument: "after", runValidators: true }
        );

        if (!updatedFuelTypes) {
            return res.status(404).json({ message: "FuelTypes Not Found" });
        }

        return res.status(200).json(updatedFuelTypes);
    } catch (err) {
        if (err.name === "ValidationError") {
            return res.status(400).json({ message: err.message });
        }

        if (err.code === 11000) {
            return res
                .status(409)
                .json({ message: "fueltypes  with this data already exists" });
        }

        console.log(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}
async function deleteFuelTypes(req, res) {
    try {
        const deletedFuelTypes = await FuelTypes.findByIdAndDelete(req.params.FuelTypesId);
        if (!deletedFuelTypes) {
            return res.status(404).json({ message: "FuelType Not Found" });
        }
        res.sendStatus(204);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Internal Server Error" });
    }
}


module.exports = { CreateFuelTypes, getAllFuelTypes, getFuelTypesById, updateFuelTypes, deleteFuelTypes }



