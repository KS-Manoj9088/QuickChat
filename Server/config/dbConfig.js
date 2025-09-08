const mongoose = require("mongoose");

// Connect to MongoDb Database
mongoose.connect(process.env.MONGO_URI);

// Connect to Db and Check It Connection State
const db = mongoose.connection;

db.on('connected', ()=>{
    console.log("DB Connection Succesfull!");
});

db.on("err", ()=>{
    console.log("DB Connection Failed!");
})

module.exports = db;