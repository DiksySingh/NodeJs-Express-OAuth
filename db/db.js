const mongoose = require("mongoose");

async function connectDB(URI) {
    return await mongoose.connect(URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    });
}

module.exports = connectDB;