// Load Environment Variables

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

// Database Connection

const connectDB = require("./config/db");

// Routes

const authRoutes = require("./routes/authRoutes");
const questionRoutes = require("./routes/questionroutes");
const answerRoutes = require("./routes/answerroutes");
const notificationRoutes = require("./routes/notificationroutes");

// JWT Middleware

const verifyToken = require(
    "./middleware/authMiddleware"
);

const app = express();

// Create HTTP Server

const server = http.createServer(app);

// Socket.io Server

const io = new Server(server, {

    cors: {

        origin: "*",

        methods: [

            "GET",

            "POST"

        ]

    }

});

// Connect MongoDB

connectDB();

// Middleware

app.use(cors());

app.use(express.json());

// Routes

app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/questions",
    questionRoutes
);

app.use(
    "/api/answers",
    answerRoutes
);

app.use(
    "/api/notifications",
    notificationRoutes
);

// Default Route

app.get(

    "/",

    (req, res) => {

        res.send(

            "DoConnect Backend Running Successfully"

        );

    }

);

// Protected Route

app.get(

    "/api/protected",

    verifyToken,

    (req, res) => {

        res.status(200).json({

            message:

            "Protected Route Access Granted",

            user:

            req.user

        });

    }

);

// Socket.io Chat

io.on(

    "connection",

    (socket) => {

        console.log(

            "User Connected:",

            socket.id

        );

        socket.on(

            "sendMessage",

            (data) => {

                console.log(

                    "Message Received:",

                    data

                );

                io.emit(

                    "receiveMessage",

                    data

                );

            }

        );

        socket.on(

            "disconnect",

            () => {

                console.log(

                    "User Disconnected:",

                    socket.id

                );

            }

        );

    }

);

// Start Server

const PORT =

process.env.PORT || 5000;

server.listen(

    PORT,

    () => {

        console.log(

            `Server Running On Port ${PORT}`

        );

    }

);