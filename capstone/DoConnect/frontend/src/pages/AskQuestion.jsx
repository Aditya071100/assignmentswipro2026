import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

function AskQuestion() {

    const navigate = useNavigate();

    const [title, setTitle] =
    useState("");

    const submitQuestion = async () => {

        if (

            title.trim() === ""

        ) {

            alert(
                "Please enter your question"
            );

            return;

        }

        try {

            await axios.post(

                "http://localhost:5000/api/questions",

                {

                    title,

                    description: "",

                    author: "Aditya"

                }

            );

            alert(
                "Question Submitted Successfully"
            );

            navigate(
                "/home"
            );

        }

        catch (error) {

            console.log(error);

            if (

                error.response &&

                error.response.data &&

                error.response.data.message

            ) {

                alert(

                    error.response.data.message

                );

            }

            else {

                alert(

                    "Failed To Submit Question"

                );

            }

        }

    };

    return (

        <div
            style={{
                backgroundColor: "#f4f6f8",
                minHeight: "100vh"
            }}
        >

            <Navbar />

            <div

                style={{

                    width: "90%",

                    maxWidth: "900px",

                    margin: "30px auto",

                    backgroundColor: "white",

                    padding: "30px",

                    borderRadius: "12px",

                    boxShadow:
                    "0px 2px 10px rgba(0,0,0,0.1)"

                }}

            >

                <h2
                    style={{
                        color: "#2c3e50"
                    }}
                >

                    Ask a Question

                </h2>

                <p
                    style={{
                        color: "#666"
                    }}
                >

                    Enter your question and start a discussion.

                </p>

                <br />

                <input

                    type="text"

                    placeholder="What would you like to ask?"

                    value={title}

                    onChange={(e) =>

                        setTitle(
                            e.target.value
                        )

                    }

                    style={{

                        width: "100%",

                        padding: "15px",

                        borderRadius: "8px",

                        border:
                        "1px solid #ccc",

                        fontSize: "18px"

                    }}

                />

                <br />
                <br />

                <button

                    onClick={
                        submitQuestion
                    }

                    style={{

                        backgroundColor:
                        "#3498db",

                        color: "white",

                        border: "none",

                        padding:
                        "12px 24px",

                        borderRadius:
                        "8px",

                        cursor:
                        "pointer",

                        fontWeight:
                        "bold",

                        fontSize:
                        "16px"

                    }}

                >

                    Submit Question

                </button>

            </div>

        </div>

    );

}

export default AskQuestion;