import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function Navbar() {

    const navigate = useNavigate();

    const [notificationCount, setNotificationCount] =
    useState(0);

    useEffect(() => {

        fetchNotifications();

    }, []);

    const fetchNotifications = async () => {

        try {

            const response = await axios.get(

                "http://localhost:5000/api/notifications"

            );

            setNotificationCount(

                response.data.length

            );

        }

        catch (error) {

            console.log(error);

        }

    };

    const logoutUser = () => {

        localStorage.removeItem("user");

        alert("Logged Out Successfully");

        navigate("/");

    };

    return (

        <div

            style={{

                background: "#2c3e50",

                display: "flex",

                justifyContent: "space-between",

                alignItems: "center",

                flexWrap: "wrap",

                padding: "15px 30px",

                boxShadow:
                "0px 2px 10px rgba(0,0,0,0.2)",

                marginBottom: "20px"

            }}

        >

            {/* Logo */}

            <h2

                style={{

                    color: "white",

                    margin: 0,

                    cursor: "pointer"

                }}

                onClick={() =>
                    navigate("/home")
                }

            >

                DoConnect

            </h2>

            {/* Navigation */}

            <div

                style={{

                    display: "flex",

                    flexWrap: "wrap",

                    gap: "10px",

                    justifyContent: "center",

                    marginTop: "10px"

                }}

            >

                <button

                    style={buttonStyle}

                    onClick={() =>
                        navigate("/home")
                    }

                >

                    Home

                </button>

                <button

                    style={buttonStyle}

                    onClick={() =>
                        navigate("/ask")
                    }

                >

                    Ask Question

                </button>

                <button

                    style={buttonStyle}

                    onClick={() =>
                        navigate("/chat")
                    }

                >

                    Chat

                </button>

                <button

                    style={buttonStyle}

                    onClick={() =>
                        navigate("/admin")
                    }

                >

                    Admin

                </button>

                <button

                    style={notificationStyle}

                    onClick={() =>
                        navigate("/notifications")
                    }

                >

                    🔔 Notifications

                    {" "}

                    ({notificationCount})

                </button>

                <button

                    style={logoutStyle}

                    onClick={logoutUser}

                >

                    Logout

                </button>

            </div>

        </div>

    );

}

const buttonStyle = {

    padding: "8px 15px",

    border: "none",

    borderRadius: "5px",

    backgroundColor: "#3498db",

    color: "white",

    cursor: "pointer",

    fontWeight: "bold"

};

const notificationStyle = {

    padding: "8px 15px",

    border: "none",

    borderRadius: "5px",

    backgroundColor: "#f39c12",

    color: "white",

    cursor: "pointer",

    fontWeight: "bold"

};

const logoutStyle = {

    padding: "8px 15px",

    border: "none",

    borderRadius: "5px",

    backgroundColor: "#e74c3c",

    color: "white",

    cursor: "pointer",

    fontWeight: "bold"

};

export default Navbar;