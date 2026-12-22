require("dotenv").config({ path: "../.env" });

const mongoose = require("mongoose");
const data = require("./data.js");
const Listing = require("../models/listing.js");

const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const geocodingClient = mbxGeocoding({
    accessToken: process.env.MAP_TOKEN
});

const dbUrl=process.env.ATLASDB_URL;

async function main() {
    await mongoose.connect(dbUrl);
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
                owner: "6b29f933a49100b8edba8a69",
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