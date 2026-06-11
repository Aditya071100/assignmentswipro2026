const jwt = require("jsonwebtoken");

// Middleware to verify JWT token

const verifyToken = (

    req,

    res,

    next

) => {

    try {

        // Get token from request header

        const token =

        req.header(
            "Authorization"
        );

        // Check if token exists

        if (!token) {

            return res.status(401).json({

                message:
                "Access Denied"

            });

        }

        // Verify token using secret key

        const verified =

        jwt.verify(

            token,

            process.env.JWT_SECRET

        );

        // Store decoded user information

        req.user = verified;

        // Move to next middleware or route

        next();

    }

    catch (error) {

        res.status(401).json({

            message:
            "Invalid Token"

        });

    }

};

module.exports =
verifyToken;