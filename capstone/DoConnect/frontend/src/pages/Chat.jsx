import { useState, useEffect } from "react";
import io from "socket.io-client";

import Navbar from "../components/Navbar";

const socket = io(
    "http://localhost:5000"
);

function Chat() {

    const [message, setMessage] =
    useState("");

    const [messages, setMessages] =
    useState([]);

    useEffect(() => {

        socket.on(

            "receiveMessage",

            (data) => {

                setMessages(

                    (prev) => [

                        ...prev,

                        data

                    ]

                );

            }

        );

        return () => {

            socket.off(
                "receiveMessage"
            );

        };

    }, []);

    const sendMessage = () => {

        if (

            message.trim() === ""

        ) {

            return;

        }

        socket.emit(

            "sendMessage",

            {

                user: "Aditya",

                message

            }

        );

        setMessage("");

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

                    width: "70%",

                    margin: "auto",

                    marginTop: "20px",

                    backgroundColor: "white",

                    padding: "20px",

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

                    💬 DoConnect Real-Time Chat

                </h2>

                <hr />

                <div

                    style={{

                        height: "350px",

                        overflowY: "auto",

                        padding: "10px"

                    }}

                >

                    {

                        messages.map(

                            (

                                msg,

                                index

                            ) => (

                                <div

                                    key={index}

                                    style={{

                                        backgroundColor:
                                        "#ecf0f1",

                                        padding: "10px",

                                        borderRadius: "8px",

                                        marginBottom: "10px"

                                    }}

                                >

                                    <b>

                                        {msg.user}

                                    </b>

                                    <br />

                                    {msg.message}

                                </div>

                            )

                        )

                    }

                </div>

                <hr />

                <input

                    type="text"

                    placeholder="Type your message..."

                    value={message}

                    onChange={(e) =>

                        setMessage(
                            e.target.value
                        )

                    }

                    style={{

                        width: "80%",

                        padding: "12px",

                        borderRadius: "8px",

                        border:
                            "1px solid #ccc"

                    }}

                />

                {" "}

                <button

                    onClick={sendMessage}

                    style={{

                        backgroundColor:
                            "#3498db",

                        color: "white",

                        border: "none",

                        padding:
                            "12px 20px",

                        borderRadius:
                            "8px",

                        cursor:
                            "pointer"

                    }}

                >

                    Send

                </button>

            </div>

        </div>

    );

}

export default Chat;