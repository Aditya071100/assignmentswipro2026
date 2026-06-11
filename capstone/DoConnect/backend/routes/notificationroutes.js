const express = require("express");

const router = express.Router();

const {

    getNotifications

} = require(

    "../controllers/notificationcontroller"

);

router.get(

    "/",

    getNotifications

);

module.exports = router;