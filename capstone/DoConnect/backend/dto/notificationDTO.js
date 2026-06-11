const notificationDTO = (

    notification

) => {

    return {

        id: notification._id,

        message: notification.message

    };

};

module.exports =
notificationDTO;