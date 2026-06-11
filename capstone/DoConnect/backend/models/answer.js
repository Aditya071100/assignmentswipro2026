const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema({

    text: {

        type: String,

        required: true

    },

    author: {

        type: String,

        required: true

    },

    questionId: {

        type: String,

        required: true

    },

    approved: {

        type: Boolean,

        default: false

    }

},

{

    timestamps: true

}

);

module.exports = mongoose.model(

    "Answer",

    answerSchema

);