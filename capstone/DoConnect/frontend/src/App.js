import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import AskQuestion from "./pages/AskQuestion";
import ViewQuestion from "./pages/ViewQuestion";
import Chat from "./pages/Chat";
import AdminDashboard from "./pages/AdminDashboard";
import Notifications from "./pages/Notifications";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/home"
          element={<Home />}
        />

        <Route
          path="/ask"
          element={<AskQuestion />}
        />

        <Route
  path="/view/:id"
  element={<ViewQuestion />}
/>
<Route
    path="/notifications"
    element={<Notifications />}
/>
        <Route
          path="/chat"
          element={<Chat />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;