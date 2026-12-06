const app = require("./src/app");
const predictionService = require("./src/services/prediction.service");

const PORT = 3002;

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);

    predictionService.initModel().catch((error) => {
        console.error("Error al cargar el modelo ONNX:", error);
    });
});