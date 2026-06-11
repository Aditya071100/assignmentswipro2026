const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({

    title: {

        type: String,

        required: true

    },

    description: {

        type: String,

        default: ""

    },

    author: {

        type: String,

        required: true

    },

    approved: {

        type: Boolean,

        default: false

    },

    status: {

        type: String,

        default: "Open"

    }

},

{

    timestamps: true

}

);

module.exports = mongoose.model(

    "Question",

    questionSchema

);