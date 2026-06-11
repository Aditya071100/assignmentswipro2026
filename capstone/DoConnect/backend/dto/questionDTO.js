const questionDTO = (

    question

) => {

    return {

        id: question._id,

        title: question.title,

        description: question.description,

        author: question.author,

        approved: question.approved,

        status: question.status

    };

};

module.exports = questionDTO;