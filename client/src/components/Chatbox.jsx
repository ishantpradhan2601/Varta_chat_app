import React from "react";
import { ChatState } from "../context/ChatProvider";
import SingleChat from "./SingleChat";

const Chatbox = ({ fetchAgain, setFetchAgain }) => {
    const { selectedChat } = ChatState();

    return (
        <div className={`chat-window ${!selectedChat ? "hide-on-mobile" : "show-on-mobile"}`}>
            {selectedChat ? (
                <SingleChat fetchAgain={fetchAgain} setFetchAgain={setFetchAgain} />
            ) : (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'var(--text-secondary)' }}>
                    <div style={{ textAlign: 'center' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Select a chat to start messaging</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Your messages are end-to-end encrypted</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Chatbox;
