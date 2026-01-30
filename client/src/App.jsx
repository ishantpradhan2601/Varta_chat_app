import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Chatpage from "./pages/Chatpage";
import AdminPage from "./pages/AdminPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ChatState } from "./context/ChatProvider";

function App() {
  const { theme } = ChatState();

  return (
    <div className="App">
      <ToastContainer position="bottom-right" theme={theme === 'dark' ? 'dark' : 'light'} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/chats" element={<Chatpage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </div>
  );
}

export default App;
