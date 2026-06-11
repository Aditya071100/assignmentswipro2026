const User = require("../models/user");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

// Register New User

exports.register = async (

    req,

    res

) => {

    try {

        const {

            name,

            email,

            password

        } = req.body;

        // Hash password before storing in database

        const hashedPassword =

        await bcrypt.hash(

            password,

            10

        );

        // Create user document

        const user =

        await User.create({

            name,

            email,

            password:

            hashedPassword

        });

        res.status(201).json({

            message:

            "User Registered",

            user

        });

    }

    catch(error){

        res.status(500).json({

            message:

            error.message

        });

    }

};

// Login Existing User

exports.login = async (

    req,

    res

) => {

    try {

        const {

            email,

            password

        } = req.body;

        // Find user using email

        const user =

        await User.findOne({

            email

        });

        if(!user){

            return res.status(400).json({

                message:

                "User Not Found"

            });

        }

        // Compare entered password with hashed password

        const isMatch =

        await bcrypt.compare(

            password,

            user.password

        );

        if(!isMatch){

            return res.status(400).json({

                message:

                "Invalid Password"

            });

        }

        // Generate JWT token after successful login

        const token =

        jwt.sign(

            {

                userId:

                user._id

            },

            process.env.JWT_SECRET,

            {

                expiresIn:

                "1d"

            }

        );

        res.status(200).json({

            token,

            user

        });

    }

    catch(error){

        res.status(500).json({

            message:

            error.message

        });

    }

};