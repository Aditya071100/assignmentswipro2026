import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Notifications() {

    const [notifications, setNotifications] =
    useState([]);

    useEffect(() => {

        fetchNotifications();

    }, []);

    const fetchNotifications = async () => {

        const response = await axios.get(
            "http://localhost:5000/api/notifications"
        );

        setNotifications(
            response.data
        );

    };

    return (

        <div>

            <Navbar />

            <h1>
                Notifications
            </h1>

            {

                notifications.map(

                    (item) => (

                        <div
                            key={item.id}
                        >

                            🔔 {item.message}

                        </div>

                    )

                )

            }

        </div>

    );

}

export default Notifications;