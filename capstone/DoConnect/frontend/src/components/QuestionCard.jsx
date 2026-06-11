import { useNavigate } from "react-router-dom";
import axios from "axios";

function QuestionCard(props) {

    const navigate = useNavigate();

    const openDiscussion = () => {

        navigate(

            `/view/${props.id}`

        );

    };

    const deleteQuestion = async () => {

        const confirmDelete = window.confirm(

            "Are you sure you want to delete this question?"

        );

        if (!confirmDelete) {

            return;

        }

        try {

            await axios.delete(

                `http://localhost:5000/api/questions/${props.id}`

            );

            alert(

                "Question Deleted Successfully"

            );

            window.location.reload();

        }

        catch (error) {

            console.log(error);

            alert(

                "Failed To Delete Question"

            );

        }

    };

    return (

        <div

            
        style={{

    background:
    "linear-gradient(135deg,#ffffff,#f8f9fa)",

    borderLeft:
    "5px solid #3498db",

    padding: "15px",

    marginTop: "12px",

    borderRadius: "10px",

    boxShadow:
    "0px 2px 8px rgba(0,0,0,0.1)"

}}
        >

            <h2
                style={{
                    color: "#2c3e50",
                    margin: "0 0 8px 0"
                }}
            >

                {props.title}

            </h2>

            <p
                style={{
                    color: "#666",
                    margin: "0 0 12px 0"
                }}
            >

                👤 Posted by: {props.author}

            </p>

            <div>

                <button

                    style={viewButton}

                    onClick={
                        openDiscussion
                    }

                >

                    View Discussion

                </button>

                {" "}

                <button

                    style={deleteButton}

                    onClick={
                        deleteQuestion
                    }

                >

                    Delete

                </button>

            </div>

        </div>

    );

}

const viewButton = {

    backgroundColor: "#3498db",

    color: "white",

    border: "none",

    padding: "8px 15px",

    borderRadius: "5px",

    cursor: "pointer"

};

const deleteButton = {

    backgroundColor: "#e74c3c",

    color: "white",

    border: "none",

    padding: "8px 15px",

    borderRadius: "5px",

    cursor: "pointer"

};

export default QuestionCard;