import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

    const navigate =
    useNavigate();

    const [email,
    setEmail] =
    useState("");

    const [password,
    setPassword] =
    useState("");

    const loginUser = async () => {

        if (

            email.trim() === "" ||

            password.trim() === ""

        ) {

            alert(
                "Please fill all fields"
            );

            return;

        }

        try {

            const response =

            await axios.post(

                "http://localhost:5000/api/auth/login",

                {

                    email,

                    password

                }

            );

            // Store JWT Token

            localStorage.setItem(

                "token",

                response.data.token

            );

            alert(
                "Login Successful"
            );

            navigate(
                "/home"
            );

        }

        catch (error) {

            console.log(error);

            alert(
                "Invalid Credentials"
            );

        }

    };

    return (

        <div

            style={{

                minHeight: "100vh",

                backgroundColor: "#f4f6f8",

                display: "flex",

                justifyContent: "center",

                alignItems: "center"

            }}

        >

            <div

                style={{

                    backgroundColor: "white",

                    padding: "40px",

                    borderRadius: "12px",

                    boxShadow:
                        "0px 2px 10px rgba(0,0,0,0.1)",

                    width: "350px",

                    textAlign: "center"

                }}

            >

                <h1
                    style={{
                        color: "#2c3e50"
                    }}
                >

                    DoConnect

                </h1>

                <p
                    style={{
                        color: "#666"
                    }}
                >

                    Welcome Back 👋

                </p>

                <br />

                <input

                    type="email"

                    placeholder="Enter Email"

                    value={email}

                    onChange={(e)=>

                        setEmail(
                            e.target.value
                        )

                    }

                    style={{

                        width: "100%",

                        padding: "12px",

                        borderRadius: "8px",

                        border:
                            "1px solid #ccc"

                    }}

                />

                <br />

                <br />

                <input

                    type="password"

                    placeholder="Enter Password"

                    value={password}

                    onChange={(e)=>

                        setPassword(
                            e.target.value
                        )

                    }

                    style={{

                        width: "100%",

                        padding: "12px",

                        borderRadius: "8px",

                        border:
                            "1px solid #ccc"

                    }}

                />

                <br />

                <br />

                <button

                    onClick={
                        loginUser
                    }

                    style={{

                        width: "100%",

                        padding: "12px",

                        border: "none",

                        borderRadius: "8px",

                        backgroundColor:
                            "#3498db",

                        color: "white",

                        fontWeight: "bold",

                        cursor: "pointer"

                    }}

                >

                    Login

                </button>

                <br />

                <br />

                <button

                    onClick={()=>

                        navigate(
                            "/register"
                        )

                    }

                    style={{

                        width: "100%",

                        padding: "12px",

                        border: "none",

                        borderRadius: "8px",

                        backgroundColor:
                            "#2ecc71",

                        color: "white",

                        fontWeight: "bold",

                        cursor: "pointer"

                    }}

                >

                    Create Account

                </button>

            </div>

        </div>

    );

}

export default Login;