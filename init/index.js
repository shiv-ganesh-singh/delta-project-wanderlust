const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
async function main() {
  await mongoose.connect(MONGO_URL);
}
main()
  .then(() => {
    console.log("connection to db successfull");
  })
  .catch(() => {
    console.log("connection failure ");
  });

async function initDB() {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => {
    return {
      ...obj,
      owner: "690728ee682d694a2f2272dd",
    };
  });
  await Listing.insertMany(initData.data);
  console.log("data was initialized successfully");
}

initDB();
