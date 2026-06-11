const express = require("express");

const router = express.Router();

const {

    getAnswers,

    addAnswer

} = require(
    "../controllers/answercontroller"
);

router.get(
    "/",
    getAnswers
);

router.post(
    "/",
    addAnswer
);

module.exports = router;