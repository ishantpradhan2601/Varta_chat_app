import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ChatState } from "../../context/ChatProvider";
import { Search, Bell, LogOut, Loader2, ShieldCheck, Sun, Moon } from "lucide-react";
import ProfileModal from "./ProfileModal";
import { useNavigate, Link } from "react-router-dom";

const SideDrawer = () => {
    const [search, setSearch] = useState("");
    const [searchResult, setSearchResult] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingChat, setLoadingChat] = useState(false);
    const [showDrawer, setShowDrawer] = useState(false);

    const { user, setUser, setSelectedChat, chats, setChats, notification, setNotification, theme, toggleTheme } = ChatState();
    const navigate = useNavigate();

    const logoutHandler = () => {
        localStorage.removeItem("userInfo");
        setUser(null);
        navigate("/");
    };

    const handleSearch = async (query) => {
        setSearch(query);
        if (!query) {
            setSearchResult([]);
            return;
        }

        try {
            setLoading(true);
            const config = {
                headers: {
                    Authorization: `Bearer ${user?.token}`,
                },
            };
            const { data } = await axios.get(`/api/user?search=${query}`, config);
            setLoading(false);
            setSearchResult(data);
        } catch (error) {
            toast.error("Failed to load search results");
            setLoading(false);
        }
    };

    const accessChat = async (userId) => {
        try {
            setLoadingChat(true);
            const config = {
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.post(`/api/chat`, { userId }, config);

            if (!chats.find((c) => c._id === data._id)) setChats([data, ...chats]);
            setSelectedChat(data);
            setLoadingChat(false);
            setShowDrawer(false);
        } catch (error) {
            toast.error("Error fetching the chat");
            setLoadingChat(false);
        }
    };

    return (
        <>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "var(--secondary-bg)",
                width: "100%",
                padding: "10px 20px",
                borderBottom: "1px solid #e2e8f0",
                boxShadow: "0 2px 4px rgba(0,0,0,0.02)"
            }}>
                <button
                    onClick={() => setShowDrawer(true)}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        background: "var(--accent-light)",
                        border: "none",
                        padding: "8px 15px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        color: "var(--text-secondary)",
                        fontWeight: "500",
                        transition: "all 0.2s"
                    }}
                >
                    <Search size={18} />
                    <span className="search-text">Search User</span>
                </button>
                {user?.isAdmin && (
                    <Link
                        to="/admin"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            background: "rgba(239, 68, 68, 0.1)",
                            border: "none",
                            padding: "8px 15px",
                            borderRadius: "8px",
                            textDecoration: "none",
                            cursor: "pointer",
                            color: "#ef4444",
                            fontWeight: "600",
                            transition: "all 0.2s",
                            marginLeft: "10px"
                        }}
                        onMouseOver={(e) => { e.currentTarget.style.background = "#ef4444"; e.currentTarget.style.color = "white" }}
                        onMouseOut={(e) => { e.currentTarget.style.background = "rgba(239, 68, 68, 0.1)"; e.currentTarget.style.color = "#ef4444" }}
                    >
                        <ShieldCheck size={18} />
                        <span>Admin Dashboard</span>
                    </Link>
                )}

                <h1 className="logo-text" style={{
                    fontSize: "1.5rem",
                    fontWeight: "800",
                    color: "var(--accent-color)",
                    margin: 0
                }}>
                    Varta
                </h1>

                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    {/* Theme toggle */}
                    <button onClick={toggleTheme} style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--text-secondary)", display: "flex", alignItems: "center" }}>
                        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    <div style={{ position: "relative", cursor: "pointer" }}>
                        <Bell size={20} color="var(--text-secondary)" />
                        {notification.length > 0 && (
                            <span style={{
                                position: "absolute",
                                top: "-5px",
                                right: "-5px",
                                background: "#ef4444",
                                color: "white",
                                borderRadius: "50%",
                                width: "16px",
                                height: "16px",
                                fontSize: "10px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}>
                                {notification.length}
                            </span>
                        )}
                    </div>

                    <ProfileModal>
                        <img
                            src={user?.pic || "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg"}
                            alt={user?.name || "User"}
                            style={{
                                width: "35px",
                                height: "35px",
                                borderRadius: "50%",
                                cursor: "pointer",
                                border: "2px solid var(--accent-light)"
                            }}
                        />
                    </ProfileModal>

                    <button
                        onClick={logoutHandler}
                        style={{
                            background: "transparent",
                            border: "none",
                            cursor: "pointer",
                            color: "#ef4444",
                            display: "flex",
                            alignItems: "center"
                        }}
                    >
                        <LogOut size={20} />
                    </button>
                </div>
            </div>

            {/* Sidebar Search Drawer Overlay */}
            {showDrawer && (
                <div style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "rgba(0,0,0,0.1)",
                    zIndex: 2000,
                    display: "flex"
                }} onClick={() => setShowDrawer(false)}>
                    <div style={{
                        width: "350px",
                        background: "var(--secondary-bg)",
                        height: "100%",
                        padding: "20px",
                        boxShadow: "4px 0 20px rgba(0,0,0,0.1)",
                        animation: "slideIn 0.3s ease-out"
                    }} onClick={(e) => e.stopPropagation()}>
                        <h2 style={{ marginBottom: "20px", fontWeight: "800" }}>Search Users</h2>

                        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                            <input
                                placeholder="Search by name or email"
                                value={search}
                                onChange={(e) => handleSearch(e.target.value)}
                                style={{
                                    flex: 1,
                                    padding: "10px 15px",
                                    borderRadius: "8px",
                                    border: "1px solid #e2e8f0",
                                    outline: "none"
                                }}
                            />
                        </div>

                        {loading ? (
                            <div style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
                                <Loader2 className="animate-spin" size={32} color="var(--accent-color)" />
                            </div>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                {searchResult?.length > 0 ? (
                                    searchResult.map((u) => (
                                        <div
                                            key={u._id}
                                            onClick={() => accessChat(u._id)}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "12px",
                                                padding: "12px",
                                                borderRadius: "12px",
                                                cursor: "pointer",
                                                background: "var(--primary-bg)",
                                                transition: "all 0.2s"
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = "var(--accent-light)"}
                                            onMouseLeave={(e) => e.currentTarget.style.background = "var(--primary-bg)"}
                                        >
                                            <img src={u.pic} alt={u.name} style={{ width: "40px", height: "40px", borderRadius: "50%" }} />
                                            <div>
                                                <p style={{ fontWeight: "600", fontSize: "0.9rem" }}>{u.name}</p>
                                                <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{u.email}</p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    search && <p style={{ textAlign: "center", color: "var(--text-secondary)", fontSize: "0.9rem" }}>No users found</p>
                                )}
                            </div>
                        )}
                        {loadingChat && <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}><Loader2 className="animate-spin" size={24} color="var(--accent-color)" /></div>}
                    </div>
                </div>
            )}
        </>
    );
};

export default SideDrawer;
