const express = require("express");

const router = express.Router();

const {

    getQuestions,

    getQuestionById,

    addQuestion,

    approveQuestion,

    updateQuestion,

    deleteQuestion,

    closeQuestion

} = require(

    "../controllers/questioncontroller"

);

// Get All Questions

router.get(

    "/",

    getQuestions

);

// Get Question By Id

router.get(

    "/:id",

    getQuestionById

);

// Add Question

router.post(

    "/",

    addQuestion

);

// Approve Question

router.put(

    "/:id/approve",

    approveQuestion

);

// Update Question

router.put(

    "/:id",

    updateQuestion

);

// Delete Question

router.delete(

    "/:id",

    deleteQuestion

);

module.exports = router;