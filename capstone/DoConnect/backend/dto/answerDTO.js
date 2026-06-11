const answerDTO = (

    answer

) => {

    return {

        id: answer._id,

        text: answer.text,

        author: answer.author,

        questionId: answer.questionId,

        approved: answer.approved

    };

};

module.exports = answerDTO;