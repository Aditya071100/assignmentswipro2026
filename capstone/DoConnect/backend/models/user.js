const mongoose = require("mongoose");

// User Schema
// Stores registered user information

const userSchema = new mongoose.Schema({

    // Full name of the user
    name: {

        type: String,

        required: true

    },

    // User email used for login
    email: {

        type: String,

        required: true,

        unique: true

    },

    // Hashed password stored 
    password: {

        type: String,

        required: true

    }

});

// Export

module.exports = mongoose.model(

    "User",

    userSchema

);