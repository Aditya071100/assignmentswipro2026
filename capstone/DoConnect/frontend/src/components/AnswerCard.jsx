import { useState } from "react";
import LikeButton from "./LikeButton";

function AnswerCard(props) {

    // State variable for comments
    const [comment, setComment] =
    useState("");

    // Store comments
    const [comments, setComments] =
    useState([]);

    // Add new comment
    const addComment = () => {

        if (comment === "") {

            alert(
                "Please write a comment"
            );

            return;

        }

        setComments(

            [

                ...comments,

                comment

            ]

        );

        setComment("");

    };

    // Edit Answer
    const editAnswer = () => {

        const newAnswer = prompt(

            "Update Answer",

            props.text

        );

        if (!newAnswer) {

            return;

        }

        const answers = JSON.parse(

            localStorage.getItem(
                "answers"
            )

        ) || [];

        answers[props.index].text =
        newAnswer;

        localStorage.setItem(

            "answers",

            JSON.stringify(
                answers
            )

        );

        alert(
            "Answer Updated"
        );

        window.location.reload();

    };

    // Delete Answer
    const deleteAnswer = () => {

        const answers = JSON.parse(

            localStorage.getItem(
                "answers"
            )

        ) || [];

        answers.splice(

            props.index,

            1

        );

        localStorage.setItem(

            "answers",

            JSON.stringify(
                answers
            )

        );

        alert(
            "Answer Deleted"
        );

        window.location.reload();

    };

    return (

        <div

            style={{

                border: "1px solid gray",

                padding: "20px",

                marginTop: "20px",

                borderRadius: "8px"

            }}

        >

            {/* Display Answer */}

            <p>

                {props.text}

            </p>

            <br />

            {/* Display Author */}

            <p>

                Answered By :

                {props.author}

            </p>

            <br />

            {/* Like Feature */}

            <LikeButton />

            <br /><br />

            {/* Answer Actions */}

            <button

                onClick={
                    editAnswer
                }

            >

                Edit Answer

            </button>

            {" "}

            <button

                onClick={
                    deleteAnswer
                }

            >

                Delete Answer

            </button>

            <br /><br />

            {/* Comment Section */}

            <input

                type="text"

                placeholder="Write a comment..."

                value={comment}

                onChange={(e)=>

                    setComment(
                        e.target.value
                    )

                }

            />

            {" "}

            <button

                onClick={
                    addComment
                }

            >

                Comment

            </button>

            <br /><br />

            {/* Display Comments */}

            {

                comments.map(

                    (item,index)=>(

                        <p

                            key={index}

                        >

                            💬 {item}

                        </p>

                    )

                )

            }

        </div>

    );

}

export default AnswerCard;