import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import AnswerCard from "../components/AnswerCard";

function ViewQuestion() {

    const { id } = useParams();

    const [selectedQuestion, setSelectedQuestion] =
    useState(null);

    const [answer, setAnswer] =
    useState("");

    const [answers, setAnswers] =
    useState([]);

    useEffect(() => {

        fetchQuestion();

        fetchAnswers();

    }, []);

    // Fetch Selected Question

    const fetchQuestion = async () => {

        try {

            const response =

            await axios.get(

                `http://localhost:5000/api/questions/${id}`

            );

            setSelectedQuestion(

                response.data

            );

        }

        catch (error) {

            console.log(error);

        }

    };

    // Fetch Answers

    const fetchAnswers = async () => {

        try {

            const response =

            await axios.get(

                "http://localhost:5000/api/answers"

            );

            const filteredAnswers =

            response.data.filter(

                (item) =>

                    item.questionId === id

            );

            setAnswers(
                filteredAnswers
            );

        }

        catch (error) {

            console.log(error);

        }

    };

    // Submit Answer

    const submitAnswer = async () => {

        if (

            answer.trim() === ""

        ) {

            alert(
                "Please write your answer"
            );

            return;

        }

        try {

            await axios.post(

                "http://localhost:5000/api/answers",

                {

                    text: answer,

                    author: "Aditya",

                    questionId: id

                }

            );

            alert(
                "Answer Added Successfully"
            );

            setAnswer("");

            fetchAnswers();

        }

        catch (error) {

            console.log(error);

            alert(
                "Failed To Add Answer"
            );

        }

    };

    const markResolved = () => {

        alert(
            "Discussion Marked as Resolved"
        );

    };

    if (!selectedQuestion) {

        return (

            <div>

                <Navbar />

                <h2
                    style={{
                        textAlign: "center",
                        marginTop: "50px"
                    }}
                >

                    Loading Question...

                </h2>

            </div>

        );

    }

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
                    margin: "auto"
                }}
            >

                {/* Question Section */}

                <div

                    style={{

                        backgroundColor: "white",

                        padding: "25px",

                        borderRadius: "12px",

                        boxShadow:
                            "0px 2px 10px rgba(0,0,0,0.1)"

                    }}

                >

                    <h1
                        style={{
                            color: "#2c3e50"
                        }}
                    >

                        {selectedQuestion.title}

                    </h1>

                    <p
                        style={{
                            color: "#666"
                        }}
                    >

                        👤 Asked By :

                        {" "}

                        {selectedQuestion.author}

                    </p>

                    <br />

                    <button

                        style={resolveButton}

                        onClick={
                            markResolved
                        }

                    >

                        Mark as Resolved

                    </button>

                </div>

                <br />

                {/* Answers */}

                <div

                    style={{

                        backgroundColor: "white",

                        padding: "20px",

                        borderRadius: "12px",

                        boxShadow:
                            "0px 2px 10px rgba(0,0,0,0.1)"

                    }}

                >

                    <h2>

                        Answers

                    </h2>

                    {

                        answers.length === 0

                        ?

                        (

                            <p>

                                No Answers Yet

                            </p>

                        )

                        :

                        (

                            answers.map(

                                (item) => (

                                    <AnswerCard

                                        key={
                                            item._id
                                        }

                                        text={
                                            item.text
                                        }

                                        author={
                                            item.author
                                        }

                                    />

                                )

                            )

                        )

                    }

                </div>

                <br />

                {/* Add Answer */}

                <div

                    style={{

                        backgroundColor: "white",

                        padding: "20px",

                        borderRadius: "12px",

                        boxShadow:
                            "0px 2px 10px rgba(0,0,0,0.1)"

                    }}

                >

                    <h2>

                        Add Your Answer

                    </h2>

                    <textarea

                        rows="6"

                        placeholder="Write your answer..."

                        value={answer}

                        onChange={(e) =>

                            setAnswer(
                                e.target.value
                            )

                        }

                        style={{

                            width: "100%",

                            padding: "10px",

                            borderRadius: "8px",

                            border:
                                "1px solid #ccc"

                        }}

                    />

                    <br />

                    <br />

                    <button

                        style={postButton}

                        onClick={
                            submitAnswer
                        }

                    >

                        Post Answer

                    </button>

                </div>

                <br />

            </div>

        </div>

    );

}

const resolveButton = {

    backgroundColor: "#27ae60",

    color: "white",

    border: "none",

    padding: "10px 18px",

    borderRadius: "6px",

    cursor: "pointer"

};

const postButton = {

    backgroundColor: "#3498db",

    color: "white",

    border: "none",

    padding: "10px 18px",

    borderRadius: "6px",

    cursor: "pointer"

};

export default ViewQuestion;