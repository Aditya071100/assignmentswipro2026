const questionService = require(
    "../services/questionService"
);

const questionDTO = require(
    "../dto/questionDTO"
);

const notificationService = require(
    "../services/notificationService"
);

// Get All Questions

const getQuestions = async (req, res) => {

    try {

        const questions =
        await questionService.getAllQuestions();

        res.status(200).json(

            questions.map(
                questionDTO
            )

        );

    }

    catch (error) {

        res.status(500).json({

            message:
            error.message

        });

    }

};

// Get Question By Id

const getQuestionById = async (req, res) => {

    try {

        const question =
        await questionService.getQuestionById(

            req.params.id

        );

        if (!question) {

            return res.status(404).json({

                message:
                "Question Not Found"

            });

        }

        res.status(200).json(

            questionDTO(question)

        );

    }

    catch (error) {

        res.status(500).json({

            message:
            error.message

        });

    }

};

// Add Question

const addQuestion = async (req, res) => {

    try {

        const question =

        await questionService.createQuestion(

            req.body

        );

        await notificationService.createNotification(

            `New Question Added: ${question.title}`

        );

        res.status(201).json({

            message:
            "Question Added Successfully",

            question:
            questionDTO(question)

        });

    }

    catch (error) {

        // Duplicate Question Error

        if (

            error.message ===

            "Question already exists"

        ) {

            return res.status(400).json({

                message:
                "Question already exists"

            });

        }

        res.status(500).json({

            message:
            error.message

        });

    }

};

// Update Question

const updateQuestion = async (req, res) => {

    try {

        const question =

        await questionService.updateQuestion(

            req.params.id,

            req.body

        );

        res.status(200).json({

            message:
            "Question Updated Successfully",

            question:
            questionDTO(question)

        });

    }

    catch (error) {

        res.status(500).json({

            message:
            error.message

        });

    }

};

// Delete Question

const deleteQuestion = async (req, res) => {

    try {

        await questionService.deleteQuestion(

            req.params.id

        );

        res.status(200).json({

            message:
            "Question Deleted Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            message:
            error.message

        });

    }

};

// Approve Question

const approveQuestion = async (req, res) => {

    try {

        const question =

        await questionService.approveQuestion(

            req.params.id

        );

        await notificationService.createNotification(

            `Question Approved: ${question.title}`

        );

        res.status(200).json({

            message:
            "Question Approved Successfully",

            question:
            questionDTO(question)

        });

    }

    catch (error) {

        res.status(500).json({

            message:
            error.message

        });

    }

};

module.exports = {

    getQuestions,

    getQuestionById,

    addQuestion,

    updateQuestion,

    deleteQuestion,

    approveQuestion

};