const predictionService = require("../services/prediction.service");
const { savePrediction } = require("../services/prediction.repository");

// Consultar características
function getFeatures(req, res) {
    res.json({
        features: predictionService.getFeatures()
    });
}

// Procesar petición de predicción
async function predict(req, res) {
    if (!predictionService.isReady()) {
        return res.status(503).json({ error: "Model is not ready" });
    }

    try {
        const { features, meta } = req.body || {};
        const { prediction, latencyMs } = await predictionService.predict(features);
        const timestamp = new Date();

        const predictionId = await savePrediction({
            features,
            meta,
            prediction,
            timestamp,
            latencyMs
        });

        return res.status(201).json({
            predictionId,
            prediction,
            timestamp: timestamp.toISOString(),
            latencyMs
        });
    } catch (error) {
        if (error.status === 400) {
            return res.status(400).json({ error: error.message });
        }

        console.error(error);
        return res.status(500).json({
            error: "Error al ejecutar o guardar la predicción"
        });
    }
}

module.exports = {
    getFeatures,
    predict
};
