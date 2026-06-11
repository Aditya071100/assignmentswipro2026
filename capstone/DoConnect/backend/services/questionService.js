const Question = require("../models/question");

// Get All Questions

const getAllQuestions = async () => {

    return await Question.find();

};

// Get Question By Id

const getQuestionById = async (id) => {

    return await Question.findById(id);

};

// Create Question (Duplicate Check Added)

const createQuestion = async (data) => {

    const existingQuestion =

    await Question.findOne({

        title: {

            $regex: new RegExp(

                "^" +

                data.title.trim() +

                "$",

                "i"

            )

        }

    });

    if (existingQuestion) {

        throw new Error(

            "Question already exists"

        );

    }

    return await Question.create(data);

};

// Update Question

const updateQuestion = async (

    id,

    data

) => {

    return await Question.findByIdAndUpdate(

        id,

        data,

        {

            new: true

        }

    );

};

// Delete Question

const deleteQuestion = async (id) => {

    return await Question.findByIdAndDelete(id);

};

// Approve Question

const approveQuestion = async (id) => {

    return await Question.findByIdAndUpdate(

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

    getAllQuestions,

    getQuestionById,

    createQuestion,

    updateQuestion,

    deleteQuestion,

    approveQuestion

};