const answerService = require(
    "../services/answerService"
);

const answerDTO = require(
    "../dto/answerDTO"
);

const notificationService = require(
    "../services/notificationService"
);

// Get All Answers

const getAnswers = async (

    req,

    res

) => {

    try {

        const answers =

        await answerService.getAllAnswers();

        res.status(200).json(

            answers.map(
                answerDTO
            )

        );

    }

    catch(error){

        res.status(500).json({

            message:
            error.message

        });

    }

};

// Get Answer By Id

const getAnswerById = async (

    req,

    res

) => {

    try {

        const answer =

        await answerService.getAnswerById(

            req.params.id

        );

        if(!answer){

            return res.status(404).json({

                message:
                "Answer Not Found"

            });

        }

        res.status(200).json(

            answerDTO(answer)

        );

    }

    catch(error){

        res.status(500).json({

            message:
            error.message

        });

    }

};

// Add Answer

const addAnswer = async (

    req,

    res

) => {

    try {

        const answer =

        await answerService.createAnswer(

            req.body

        );

        await notificationService.createNotification(

            "New Answer Added"

        );

        res.status(201).json({

            message:
            "Answer Added Successfully",

            answer:
            answerDTO(answer)

        });

    }

    catch(error){

        res.status(500).json({

            message:
            error.message

        });

    }

};

// Approve Answer

const approveAnswer = async (

    req,

    res

) => {

    try {

        const answer =

        await answerService.approveAnswer(

            req.params.id

        );

        await notificationService.createNotification(

            "Answer Approved"

        );

        res.status(200).json({

            message:
            "Answer Approved Successfully",

            answer:
            answerDTO(answer)

        });

    }

    catch(error){

        res.status(500).json({

            message:
            error.message

        });

    }

};

// Update Answer

const updateAnswer = async (

    req,

    res

) => {

    try {

        const answer =

        await answerService.updateAnswer(

            req.params.id,

            req.body

        );

        res.status(200).json({

            message:
            "Answer Updated Successfully",

            answer:
            answerDTO(answer)

        });

    }

    catch(error){

        res.status(500).json({

            message:
            error.message

        });

    }

};

// Delete Answer

const deleteAnswer = async (

    req,

    res

) => {

    try {

        await answerService.deleteAnswer(

            req.params.id

        );

        res.status(200).json({

            message:
            "Answer Deleted Successfully"

        });

    }

    catch(error){

        res.status(500).json({

            message:
            error.message

        });

    }

};

module.exports = {

    getAnswers,

    getAnswerById,

    addAnswer,

    approveAnswer,

    updateAnswer,

    deleteAnswer

};