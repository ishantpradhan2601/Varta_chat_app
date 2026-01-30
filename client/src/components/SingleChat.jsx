import React, { useEffect, useState } from "react";
import { ChatState } from "../context/ChatProvider";
import { toast } from "react-toastify";
import axios from "axios";
import { Send, ArrowLeft } from "lucide-react";
import ScrollableChat from "./ScrollableChat";
import io from "socket.io-client";

const ENDPOINT = window.location.hostname === "localhost" ? "http://localhost:5001" : window.location.origin;
var socket, selectedChatCompare;

const SingleChat = ({ fetchAgain, setFetchAgain }) => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [newMessage, setNewMessage] = useState("");
    const [socketConnected, setSocketConnected] = useState(false);
    const [typing, setTyping] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [typing_timeout, setTyping_timeout] = useState(null);

    const { user, selectedChat, setSelectedChat, notification, setNotification } = ChatState();

    const fetchMessages = async () => {
        if (!selectedChat || !user?.token) return;

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            setLoading(true);
            const { data } = await axios.get(`/api/message/${selectedChat._id}`, config);
            setMessages(data);
            setLoading(false);

            if (socket) socket.emit("join chat", selectedChat._id);
        } catch (error) {
            toast.error("Failed to load messages");
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user) return;

        socket = io(ENDPOINT);
        socket.emit("setup", user);
        socket.on("connected", () => {
            setSocketConnected(true);
        });
        socket.on("typing", () => setIsTyping(true));
        socket.on("stop typing", () => setIsTyping(false));

        return () => {
            if (socket) {
                socket.disconnect();
            }
        };
    }, [user]);

    useEffect(() => {
        fetchMessages();
        selectedChatCompare = selectedChat;
    }, [selectedChat]);

    useEffect(() => {
        if (!socket) return;

        socket.on("message recieved", (newMessageRecieved) => {
            if (!selectedChatCompare || selectedChatCompare._id !== newMessageRecieved.chat._id) {
                if (!notification.some(n => n._id === newMessageRecieved._id)) {
                    setNotification([newMessageRecieved, ...notification]);
                    setFetchAgain(!fetchAgain);
                }
            } else {
                setMessages((prevMessages) => [...prevMessages, newMessageRecieved]);
            }
        });

        return () => {
            socket.off("message recieved");
        };
    }, [selectedChatCompare, notification, fetchAgain]);

    const sendMessage = async (event) => {
        if ((event.key === "Enter" || event.type === "click") && newMessage.trim()) {
            if (!user?.token || !selectedChat?._id) return;

            if (socket) socket.emit("stop typing", selectedChat._id);
            try {
                const config = {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                const messageToSend = newMessage;
                setNewMessage("");
                const { data } = await axios.post(
                    "/api/message",
                    {
                        content: messageToSend,
                        chatId: selectedChat._id,
                    },
                    config
                );
                if (socket) socket.emit("new message", data);
                setMessages((prevMessages) => [...prevMessages, data]);
            } catch (error) {
                toast.error("Failed to send message");
                // Don't restore newMessage here as it creates a bad UX if typing another message
            }
        }
    };

    const typingHandler = (e) => {
        setNewMessage(e.target.value);

        if (!socketConnected || !socket || !selectedChat?._id) return;

        if (!typing) {
            setTyping(true);
            socket.emit("typing", selectedChat._id);
        }

        // Clear existing timeout
        if (typing_timeout) {
            clearTimeout(typing_timeout);
        }

        // Set new timeout for stop typing
        const timerLength = 3000;
        const timeout = setTimeout(() => {
            if (socket && selectedChat?._id) {
                socket.emit("stop typing", selectedChat._id);
            }
            setTyping(false);
        }, timerLength);

        setTyping_timeout(timeout);
    };

    if (!selectedChat) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-secondary)' }}>
                Select a chat to start messaging
            </div>
        );
    }

    return (
        <>
            <div className="chat-header" style={{ background: 'var(--accent-color)', border: 'none', color: 'white' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <button
                        className="back-button hide-on-desktop"
                        onClick={() => setSelectedChat("")}
                        style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%', display: 'flex', alignItems: 'center' }}
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img
                            src={!selectedChat.isGroupChat ? (selectedChat.users[0]?._id === user?._id ? selectedChat.users[1]?.pic : selectedChat.users[0]?.pic) : "https://cdn-icons-png.flaticon.com/512/166/166258.png"}
                            alt="avatar"
                            style={{ width: '45px', height: '45px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)', objectFit: 'cover' }}
                        />
                        <div>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>
                                {!selectedChat.isGroupChat
                                    ? selectedChat.users[0]._id === user._id ? selectedChat.users[1].name : selectedChat.users[0].name
                                    : selectedChat.chatName}
                            </h3>
                            <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>
                                {isTyping ? "typing..." : "We will reply as soon as we can"}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#f8fafc', padding: '1.5rem', minHeight: 0, overflow: 'hidden' }}>
                {loading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'var(--text-secondary)' }}>Loading messages...</div>
                ) : (
                    <ScrollableChat messages={messages} />
                )}
            </div>

            <div className="input-area" style={{ background: 'white', borderTop: '1px solid #e2e8f0', padding: '1.25rem 2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', width: '100%', background: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '20px', alignItems: 'center' }}>
                    <input
                        style={{
                            background: 'transparent',
                            border: 'none',
                            flex: 1,
                            padding: '0.75rem',
                            fontSize: '0.95rem',
                            outline: 'none'
                        }}
                        placeholder="Enter message..."
                        onChange={typingHandler}
                        value={newMessage}
                        onKeyDown={sendMessage}
                    />
                    <button
                        onClick={sendMessage}
                        style={{
                            background: 'var(--accent-color)',
                            border: 'none',
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            cursor: 'pointer',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 10px rgba(124, 58, 237, 0.3)',
                            transition: 'transform 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </>
    );
};

export default React.memo(SingleChat);
