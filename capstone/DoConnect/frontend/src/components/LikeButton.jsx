import { useState } from "react";

function LikeButton() {

    // State variable to store total likes
    const [likes, setLikes] =
    useState(0);

    // Function to increase like count
    const addLike = () => {

        setLikes(

            likes + 1

        );

    };

    return (

        <div>

            {/* Like Button */}

            <button

                onClick={
                    addLike
                }

            >

                👍 Like

            </button>

            {" "}

            {/* Display Total Likes */}

            <span>

                {likes} Likes

            </span>

        </div>

    );

}

export default LikeButton;