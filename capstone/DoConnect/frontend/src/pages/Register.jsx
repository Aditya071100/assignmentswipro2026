import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {

    const navigate = useNavigate();

    const [name, setName] =
    useState("");

    const [email, setEmail] =
    useState("");

    const [password, setPassword] =
    useState("");

    const registerUser = async () => {

        if (

            name.trim() === "" ||

            email.trim() === "" ||

            password.trim() === ""

        ) {

            alert(
                "Please fill all fields"
            );

            return;

        }

        try {

            await axios.post(

                "http://localhost:5000/api/auth/register",

                {

                    name,

                    email,

                    password

                }

            );

            alert(
                "Registration Successful"
            );

            navigate("/");

        }

        catch(error){

            console.log(error);

            alert(
                "Registration Failed"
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

                    Create Your Account 🚀

                </p>

                <br />

                <input

                    type="text"

                    placeholder="Enter Name"

                    value={name}

                    onChange={(e)=>

                        setName(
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
                        registerUser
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

                    Register

                </button>

                <br />

                <br />

                <button

                    onClick={()=>

                        navigate("/")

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

                    Go To Login

                </button>

            </div>

        </div>

    );

}

export default Register;