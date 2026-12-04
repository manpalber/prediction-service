const app = require("./src/app");
const predictionService = require("./src/services/prediction.service");

const PORT = 3002;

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