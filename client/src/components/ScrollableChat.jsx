import React from "react";
import ScrollableFeed from "react-scrollable-feed";
import { ChatState } from "../context/ChatProvider";

const ScrollableChat = ({ messages }) => {
    const { user } = ChatState();

    const isSameSender = (messages, m, i, userId) => {
        return (
            i < messages.length - 1 &&
            (messages[i + 1].sender._id !== m.sender._id ||
                messages[i + 1].sender._id === undefined) &&
            messages[i].sender._id !== userId
        );
    };

    const isLastMessage = (messages, i, userId) => {
        return (
            i === messages.length - 1 &&
            messages[messages.length - 1].sender._id !== userId &&
            messages[messages.length - 1].sender._id
        );
    };

    const isSameSenderConsecutive = (messages, m, i, userId) => {
        return (
            i < messages.length - 1 &&
            messages[i + 1].sender._id === m.sender._id &&
            messages[i].sender._id !== userId
        );
    };

    return (
        <ScrollableFeed>
            {messages &&
                messages.map((m, i) => (
                    <div
                        key={m._id || i}
                        style={{
                            display: "flex",
                            marginBottom: "8px",
                            justifyContent: m.sender._id === user._id ? "flex-end" : "flex-start",
                            animation: "messageFadeIn 0.3s ease-out forwards"
                        }}
                    >
                        {m.sender._id !== user._id && (
                            (isSameSender(messages, m, i, user._id) ||
                                isLastMessage(messages, i, user._id)) ? (
                                <img
                                    style={{
                                        marginTop: "7px",
                                        marginRight: "7px",
                                        cursor: "pointer",
                                        borderRadius: "50%",
                                        width: "30px",
                                        height: "30px",
                                        objectFit: "cover"
                                    }}
                                    title={m.sender.name}
                                    src={m.sender.pic}
                                    alt={m.sender.name}
                                />
                            ) : (
                                <div style={{ width: "37px", marginRight: "7px" }}></div>
                            )
                        )}
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: m.sender._id === user._id ? "flex-end" : "flex-start",
                                maxWidth: "80%"
                            }}
                        >
                            {!isSameSenderConsecutive(messages, m, i, user._id) && m.sender._id !== user._id && (
                                <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginBottom: "4px", marginLeft: "12px" }}>
                                    {m.sender.name}
                                </p>
                            )}
                            <div
                                style={{
                                    backgroundColor: m.sender._id === user._id ? "var(--accent-color)" : "white",
                                    color: m.sender._id === user._id ? "white" : "var(--text-primary)",
                                    borderRadius: m.sender._id === user._id ? "20px 20px 4px 20px" : "20px 20px 20px 4px",
                                    padding: "12px 18px",
                                    fontSize: "0.95rem",
                                    fontWeight: "400",
                                    lineHeight: "1.5",
                                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                                    border: m.sender._id === user._id ? "none" : "1px solid #e2e8f0",
                                    width: "fit-content",
                                    wordBreak: "break-word"
                                }}
                            >
                                {m.content}
                            </div>
                            <p
                                style={{
                                    fontSize: "0.65rem",
                                    color: "var(--text-secondary)",
                                    marginTop: "6px",
                                    marginLeft: m.sender._id !== user._id ? "12px" : "0",
                                    marginRight: m.sender._id === user._id ? "12px" : "0",
                                    fontWeight: "500",
                                    opacity: 0.8
                                }}
                            >
                                {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                        </div>
                    </div>
                ))}
        </ScrollableFeed>
    );
};

export default ScrollableChat;
