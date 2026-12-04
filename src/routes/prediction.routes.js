const express = require("express");
const predictionController = require("../controllers/prediction.controller");

const router = express.Router();

router.get("/features", predictionController.getFeatures);
router.post("/predictions", predictionController.predict);

module.exports = router;