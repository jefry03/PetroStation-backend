const service = require('../models/Services')


async function CreateServices(req, res) {
    try {
        const newService = await service.create({
            name: req.body.name,
            available: req.body.available,
            station: req.params.StationId
        })
        return res.status(201).json(newService)
    } catch (error) {
        return res.status(400).json({ error: error.message })
    }
}


async function getAllServices(req, res) {
    try {
        const allServices = await service.find({
            station: req.params.StationId
        });

        return res.status(200).json(allServices);
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

async function getServiceById(req, res) {
    try {
        const foundService = await service.findById(req.params.serviceId)
        if (!foundService) return res.status(404).json({ message: "service  Not Found" });
        return res.status(200).json(foundService);
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}
async function updateService(req, res) {
    try {
        const { name, available } = req.body;
        const updatedService = await service.findByIdAndUpdate(
            req.params.serviceId,
            { name, available },
            { returnDocument: "after", runValidators: true }
        );

        if (!updatedService) {
            return res.status(404).json({ message: "service Not Found" });
        }

        return res.status(200).json(updatedService);
    } catch (err) {
        if (err.name === "ValidationError") {
            return res.status(400).json({ message: err.message });
        }

        if (err.code === 11000) {
            return res
                .status(409)
                .json({ message: "service with this data already exists" });
        }

        console.log(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}
async function deleteService(req, res) {
    try {
        const deletedService = await service.findByIdAndDelete(req.params.serviceId);
        if (!deletedService) {
            return res.status(404).json({ message: "service Not Found" });
        }
        res.sendStatus(204);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Internal Server Error" });
    }
}


module.exports = { CreateServices, getAllServices, getServiceById, updateService, deleteService }



