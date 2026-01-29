import { useState } from "react";
import { ChatState } from "../context/ChatProvider";
import MyChats from "../components/MyChats";
import Chatbox from "../components/Chatbox";
import SideDrawer from "../components/miscellaneous/SideDrawer";

const Chatpage = () => {
    const [fetchAgain, setFetchAgain] = useState(false);
    const { user } = ChatState();

    return (
        <div style={{ width: "100%", height: "100vh", display: "flex", flexDirection: "column" }}>
            {user && <SideDrawer />}
            <div style={{ display: "flex", justifyContent: "space-between", width: "100%", flex: 1, overflow: "hidden" }}>
                {user && <MyChats fetchAgain={fetchAgain} />}
                {user && <Chatbox fetchAgain={fetchAgain} setFetchAgain={setFetchAgain} />}
            </div>
        </div>
    );
};

export default Chatpage;
