const express = require("express");
const predictionController = require("./src/controllers/prediction.controller");
const predictionService = require("./src/services/prediction.service");

const app = express();
const PORT = 3002;

app.use(express.json());
app.get("/features", predictionController.getFeatures);
app.post("/predictions", predictionController.predict);

async function start() {
    await predictionService.initModel();

    app.listen(PORT, () => {
        console.log(`Servidor en http://localhost:${PORT}`);
    });
}

start().catch((error) => {
    console.error("Error al iniciar el servidor:", error);
    process.exitCode = 1;
});
