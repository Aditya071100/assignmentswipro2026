const Notification = require(
    "../models/notification"
);

const createNotification = async (

    message

) => {

    return await Notification.create({

        message

    });

};

const getNotifications = async () => {

    return await Notification.find()

    .sort({

        createdAt: -1

    });

};

module.exports = {

    createNotification,

    getNotifications

};