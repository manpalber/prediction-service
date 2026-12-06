const express = require("express");
const predictionController = require("../controllers/prediction.controller");
const predictionService = require("../services/prediction.service");

const router = express.Router();

router.get("/features", predictionController.getFeatures);
router.post("/predictions", predictionController.predict);

router.get("/health", (req, res) => {
    res.json({
        status: "ok",
        service: "prediction-service"
    });
});

router.get("/ready", (req, res) => {
    const ready = predictionService.isReady();
    const modelVersion = "v1.0";

    if (!ready) {
        return res.status(503).json({
            ready,
            modelVersion,
            message: "Model is not ready"
        });
    }

    res.json({ ready, modelVersion });
});

module.exports = router;