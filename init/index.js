require("dotenv").config({ path: "../.env" });

const mongoose = require("mongoose");
const data = require("./data.js");
const Listing = require("../models/listing.js");

const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const geocodingClient = mbxGeocoding({
    accessToken: process.env.MAP_TOKEN
});

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});

    const updatedData = await Promise.all(
        data.data.map(async (obj) => {
            const response = await geocodingClient.forwardGeocode({
                query: obj.location,
                limit: 1
            }).send();

            return {
                ...obj,
                owner: "6af41cdcb39211c2f7136721",
                geometry: response.body.features[0].geometry
            };
        })
    );

    await Listing.insertMany(updatedData);

    console.log("data initialised");
};

main()
    .then(initDB)
    .then(() => mongoose.connection.close())
    .catch((err) => {
        console.log(err);
        mongoose.connection.close();
    });