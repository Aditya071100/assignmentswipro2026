const Answer = require("../models/answer");

const getAllAnswers = async () => {

    return await Answer.find();

};

const getAnswerById = async (id) => {

    return await Answer.findById(id);

};

const createAnswer = async (data) => {

    return await Answer.create(data);

};

const updateAnswer = async (

    id,

    data

) => {

    return await Answer.findByIdAndUpdate(

        id,

        data,

        {

            new: true

        }

    );

};

const deleteAnswer = async (id) => {

    return await Answer.findByIdAndDelete(id);

};

const approveAnswer = async (id) => {

    return await Answer.findByIdAndUpdate(

        id,

        {

            approved: true

        },

        {

            new: true

        }

    );

};

module.exports = {

    getAllAnswers,

    getAnswerById,

    createAnswer,

    updateAnswer,

    deleteAnswer,

    approveAnswer

};