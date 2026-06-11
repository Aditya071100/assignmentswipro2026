import { useState, useEffect } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import QuestionCard from "../components/QuestionCard";

function Home() {

    const [searchText, setSearchText] = useState("");

    const [questions, setQuestions] = useState([]);

    useEffect(() => {

        fetchQuestions();

    }, []);

    const fetchQuestions = async () => {

        try {

            const response = await axios.get(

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

    const filteredQuestions = questions.filter(

        (question) =>

            question.approved === true &&

            question.title

            .toLowerCase()

            .includes(

                searchText.toLowerCase()

            )

    );

    return (

        <div

            style={{

                backgroundColor: "#f4f6f8",

                minHeight: "100vh",

                display: "flex",

                flexDirection: "column"

            }}

        >

            <Navbar />

            <div style={{ flex: 1 }}>

                {/* Welcome Banner */}

                <div

                    style={{

                        width: "90%",

                        maxWidth: "1200px",

                        margin: "20px auto",

                        background:"linear-gradient(135deg,#2c3e50,#34495e)",

                        color: "white",

                        padding: "15px",

                        borderRadius: "10px",

                        textAlign: "center",

                        fontWeight: "bold",

                        fontSize: "18px"

                    }}

                >

                    🚀 Welcome to DoConnect — Learn • Discuss • Grow Together

                </div>

                {/* Search Section */}

                <div

                    style={{

                        width: "90%",

                        maxWidth: "1200px",

                        margin: "20px auto",

                        backgroundColor: "white",

                        padding: "20px",

                        borderRadius: "12px",

                        boxShadow:
                        "0px 2px 10px rgba(0,0,0,0.1)"

                    }}

                >

                    <SearchBar

                        searchText={searchText}

                        setSearchText={setSearchText}

                    />

                </div>

                {/* Question Count */}

                <div

                    style={{

                        width: "90%",

                        maxWidth: "1200px",

                        margin: "20px auto"

                    }}

                >

                    <div

                        style={{

                            backgroundColor: "white",

                            padding: "15px 20px",

                            borderRadius: "12px",

                            boxShadow:
                            "0px 2px 10px rgba(0,0,0,0.1)"

                        }}

                    >

                        <h3

                            style={{

                                margin: 0,

                                color: "#2c3e50"

                            }}

                        >

                            💬 Total Questions: {filteredQuestions.length}

                        </h3>

                    </div>

                </div>

                {/* Questions */}

                <div

                    style={{

                        width: "90%",

                        maxWidth: "1200px",

                        margin: "auto"

                    }}

                >

                    {

                        filteredQuestions.length === 0

                        ?

                        (

                            <div

                                style={{

                                    backgroundColor: "white",

                                    padding: "20px",

                                    borderRadius: "12px",

                                    textAlign: "center",

                                    boxShadow:
                                    "0px 2px 10px rgba(0,0,0,0.1)"

                                }}

                            >

                                <h2>

                                    No Questions Found

                                </h2>

                                <p>

                                    No discussions available.

                                </p>

                            </div>

                        )

                        :

                        (

                            filteredQuestions.map(

                                (question) => (

                                    <QuestionCard

                                        key={question.id}

                                        id={question.id}

                                        title={question.title}

                                        author={question.author}

                                    />

                                )

                            )

                        )

                    }

                </div>

            </div>

            <Footer />

        </div>

    );

}

export default Home;