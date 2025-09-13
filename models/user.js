const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema({
    googleId: {
        type: String,
        required: true,
        unqiue: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    photo: {
        type: String,
    }, 
    refreshToken: {
        type: String
    }
}, {timestamps: true});

const User = mongoose.model("User", userSchema);
module.exports = User;
