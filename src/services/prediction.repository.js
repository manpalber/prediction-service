const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

const predictions = client
    .db(process.env.MONGODB_DB || "prediction_service")
    .collection("predictions");

async function savePrediction(document) {
    const { insertedId } = await predictions.insertOne(document);
    return insertedId.toString();
}

module.exports = { savePrediction };