import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ChatState } from "../context/ChatProvider";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import GroupChatModal from "./miscellaneous/GroupChatModal";
import ProfileModal from "./miscellaneous/ProfileModal";

const MyChats = ({ fetchAgain }) => {
    const { selectedChat, setSelectedChat, user, chats, setChats, notification, setNotification, setUser } = ChatState();
    const navigate = useNavigate();

    const fetchChats = async () => {
        if (!user) return;
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get("/api/chat", config);
            setChats(data);
        } catch (error) {
            toast.error("Failed to load chats");
        }
    };

    const logoutHandler = () => {
        localStorage.removeItem("userInfo");
        setUser(null);
        navigate("/");
    };

    const handleSearch = async () => {
        if (!search) {
            toast.warn("Please enter something to search");
            return;
        }

        try {
            setLoading(true);
            const config = {
                headers: {
                    Authorization: `Bearer ${user?.token}`,
                },
            };
            const { data } = await axios.get(`/api/user?search=${search}`, config);
            setLoading(false);
            setSearchResult(data);
        } catch (error) {
            toast.error("Failed to fetch search results");
            setLoading(false);
        }
    };

    const accessChat = async (userId) => {
        try {
            setLoadingChat(true);
            const config = {
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${user?.token}`,
                },
            };
            const { data } = await axios.post("/api/chat", { userId }, config);

            if (!chats.find((c) => c._id === data._id)) setChats([data, ...chats]);
            setSelectedChat(data);
            setLoadingChat(false);
            setShowSearch(false);
        } catch (error) {
            toast.error("Error fetching the chat");
            setLoadingChat(false);
        }
    };

    useEffect(() => {
        fetchChats();
    }, [fetchAgain, user]);

    const getSender = (loggedUser, users) => {
        return users[0]._id === loggedUser?._id ? users[1].name : users[0].name;
    };

    return (
        <div className={`sidebar ${selectedChat ? "hide-on-mobile" : "show-on-mobile"}`}>
            <div style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0' }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Messages</h2>
                <GroupChatModal>
                    <button style={{ background: 'var(--accent-light)', border: 'none', padding: '0.50rem', borderRadius: '8px', cursor: 'pointer', color: 'var(--accent-color)' }}>
                        <Plus size={18} />
                    </button>
                </GroupChatModal>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem' }}>
                {chats ? (
                    chats.map((chat) => (
                        <div
                            key={chat._id}
                            onClick={() => setSelectedChat(chat)}
                            style={{
                                cursor: "pointer",
                                background: selectedChat === chat ? "var(--accent-color)" : "transparent",
                                color: selectedChat === chat ? "white" : "var(--text-primary)",
                                padding: "1rem 1.25rem",
                                borderRadius: "14px",
                                marginBottom: "0.5rem",
                                transition: "all 0.2s",
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem'
                            }}
                        >
                            <img
                                src={!chat?.isGroupChat ? (chat?.users[0]?._id === user?._id ? chat?.users[1]?.pic : chat?.users[0]?.pic) : "https://cdn-icons-png.flaticon.com/512/166/166258.png"}
                                alt="avatar"
                                style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', border: selectedChat === chat ? '2px solid white' : 'none' }}
                            />
                            <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>
                                {!chat?.isGroupChat
                                    ? getSender(user, chat?.users)
                                    : chat?.chatName}
                            </div>
                        </div>
                    ))
                ) : (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>Loading chats...</div>
                )}
            </div>

        </div>
    );
};

export default React.memo(MyChats);
