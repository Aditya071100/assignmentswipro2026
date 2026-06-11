import { useState, useEffect } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";

function AdminDashboard() {

    const [questions, setQuestions] =
    useState([]);

    useEffect(() => {

        fetchQuestions();

    }, []);

    const fetchQuestions = async () => {

        try {

            const response =

            await axios.get(

                "http://localhost:5000/api/questions"

            );

            setQuestions(
                response.data
            );

        }

        catch (error) {

            console.log(error);

        }

    };

    const approveQuestion = async (id) => {

        try {

            await axios.put(

                `http://localhost:5000/api/questions/${id}/approve`

            );

            alert(
                "Question Approved Successfully"
            );

            fetchQuestions();

        }

        catch (error) {

            console.log(error);

            alert(
                "Failed To Approve Question"
            );

        }

    };

    const pendingQuestions =

    questions.filter(

        (question) =>

            !question.approved

    );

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
                    width: "80%",
                    margin: "auto",
                    paddingTop: "20px"
                }}
            >

                <h1
                    style={{
                        color: "#2c3e50",
                        textAlign: "center"
                    }}
                >

                    Admin Dashboard

                </h1>

                <p
                    style={{
                        textAlign: "center",
                        color: "#666"
                    }}
                >

                    Manage and approve user questions

                </p>

                {

                    pendingQuestions.length === 0

                    ?

                    (

                        <div

                            style={{

                                backgroundColor:
                                "white",

                                padding: "30px",

                                marginTop: "30px",

                                borderRadius: "12px",

                                textAlign: "center",

                                boxShadow:
                                "0px 2px 10px rgba(0,0,0,0.1)"

                            }}

                        >

                            <h2>

                                No Pending Questions

                            </h2>

                            <p>

                                All submitted questions have been reviewed.

                            </p>

                        </div>

                    )

                    :

                    (

                        pendingQuestions.map(

                            (question) => (

                                <div

                                    key={question.id}

                                    style={{

                                        backgroundColor:
                                        "white",

                                        padding: "20px",

                                        marginTop: "20px",

                                        borderRadius:
                                        "12px",

                                        boxShadow:
                                        "0px 2px 10px rgba(0,0,0,0.1)"

                                    }}

                                >

                                    <h2
                                        style={{
                                            color: "#2c3e50"
                                        }}
                                    >

                                        {question.title}

                                    </h2>

                                    <p>

                                        {question.description}

                                    </p>

                                    <p
                                        style={{
                                            color: "#666"
                                        }}
                                    >

                                        👤 Asked By:

                                        {" "}

                                        {question.author}

                                    </p>

                                    <button

                                        onClick={() =>

                                            approveQuestion(

                                                question.id

                                            )

                                        }

                                        style={{

                                            backgroundColor:
                                            "#27ae60",

                                            color: "white",

                                            border: "none",

                                            padding:
                                            "10px 18px",

                                            borderRadius:
                                            "6px",

                                            cursor:
                                            "pointer",

                                            fontWeight:
                                            "bold"

                                        }}

                                    >

                                        Approve Question

                                    </button>

                                </div>

                            )

                        )

                    )

                }

            </div>

        </div>

    );

}

export default AdminDashboard;