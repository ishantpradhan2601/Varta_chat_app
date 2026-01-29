import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Chatpage from "./pages/Chatpage";
import AdminPage from "./pages/AdminPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div className="App">
      <ToastContainer position="bottom-right" theme="dark" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/chats" element={<Chatpage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </div>
  );
}

export default App;
