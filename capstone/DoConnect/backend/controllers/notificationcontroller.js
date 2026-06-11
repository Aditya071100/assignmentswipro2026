const notificationService = require(
    "../services/notificationService"
);

const notificationDTO = require(
    "../dto/notificationDTO"
);

const getNotifications = async (

    req,

    res

) => {

    try {

        const notifications =

        await notificationService
        .getNotifications();

        res.status(200).json(

            notifications.map(
                notificationDTO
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

module.exports = {

    getNotifications

};