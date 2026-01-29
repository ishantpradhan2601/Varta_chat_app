import React, { useEffect, useState } from "react";
import axios from "axios";
import { ChatState } from "../context/ChatProvider";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Trash2, ShieldAlert, ArrowLeft, Users, Mail } from "lucide-react";

const AdminPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const { user } = ChatState();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user || !user.isAdmin) {
            navigate("/chats");
            return;
        }
        fetchUsers();
    }, [user, navigate]);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get("/api/user/admin/users", config);
            setUsers(data);
            setLoading(false);
        } catch (error) {
            toast.error("Failed to load users");
            setLoading(false);
        }
    };

    const deleteHandler = async (userId, userName) => {
        if (window.confirm(`Are you sure you want to delete ${userName}? This action cannot be undone.`)) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                await axios.delete(`/api/user/admin/users/${userId}`, config);
                toast.success("User deleted successfully");
                fetchUsers();
            } catch (error) {
                toast.error(error.response?.data?.message || "Failed to delete user");
            }
        }
    };

    return (
        <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto", color: "white" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <button
                        onClick={() => navigate("/chats")}
                        style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "white", padding: "10px", borderRadius: "50%", cursor: "pointer", display: "flex" }}
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <h1 style={{ margin: 0, fontSize: "2rem", fontWeight: "800", background: "linear-gradient(45deg, #fff, #94a3b8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Admin Dashboard</h1>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "rgba(239, 68, 68, 0.1)", color: "#ef4444", padding: "8px 16px", borderRadius: "20px", fontSize: "0.9rem", fontWeight: "600", border: "1px solid rgba(239, 68, 68, 0.2)" }}>
                    <ShieldAlert size={16} /> Admin Access
                </div>
            </div>

            <div className="auth-container" style={{ background: "rgba(15, 23, 42, 0.6)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "24px", overflow: "hidden" }}>
                <div style={{ padding: "1.5rem", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <Users size={20} color="#94a3b8" />
                    <h2 style={{ margin: 0, fontSize: "1.25rem", color: "#94a3b8" }}>User Management</h2>
                    <span style={{ marginLeft: "auto", background: "var(--accent-color)", color: "white", padding: "4px 12px", borderRadius: "12px", fontSize: "0.8rem", fontWeight: "600" }}>{users.length} Total Users</span>
                </div>

                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                        <thead>
                            <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                                <th style={{ padding: "1.5rem", color: "#64748b", fontWeight: "600", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "1px" }}>User</th>
                                <th style={{ padding: "1.5rem", color: "#64748b", fontWeight: "600", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "1px" }}>Email</th>
                                <th style={{ padding: "1.5rem", color: "#64748b", fontWeight: "600", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "1px" }}>Role</th>
                                <th style={{ padding: "1.5rem", textAlign: "right", color: "#64748b", fontWeight: "600", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "1px" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="4" style={{ padding: "3rem", textAlign: "center", color: "#94a3b8" }}>Loading users...</td></tr>
                            ) : users.length === 0 ? (
                                <tr><td colSpan="4" style={{ padding: "3rem", textAlign: "center", color: "#94a3b8" }}>No users found.</td></tr>
                            ) : (
                                users.map((u) => (
                                    <tr key={u._id} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", transition: "background 0.2s" }} className="table-row-hover">
                                        <td style={{ padding: "1rem 1.5rem" }}>
                                            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                                                <img src={u.pic} alt={u.name} style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(255,255,255,0.1)" }} />
                                                <span style={{ fontWeight: "600" }}>{u.name}</span>
                                            </div>
                                        </td>
                                        <td style={{ padding: "1.5rem" }}>
                                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#94a3b8" }}>
                                                <Mail size={14} />
                                                {u.email}
                                            </div>
                                        </td>
                                        <td style={{ padding: "1.5rem" }}>
                                            <span style={{
                                                padding: "4px 12px",
                                                borderRadius: "20px",
                                                fontSize: "0.75rem",
                                                fontWeight: "700",
                                                background: u.isAdmin ? "rgba(245, 158, 11, 0.1)" : "rgba(34, 197, 94, 0.1)",
                                                color: u.isAdmin ? "#f59e0b" : "#22c55e",
                                                border: u.isAdmin ? "1px solid rgba(245, 158, 11, 0.2)" : "1px solid rgba(34, 197, 94, 0.2)"
                                            }}>
                                                {u.isAdmin ? "ADMIN" : "USER"}
                                            </span>
                                        </td>
                                        <td style={{ padding: "1.5rem", textAlign: "right" }}>
                                            {!u.isAdmin && (
                                                <button
                                                    onClick={() => deleteHandler(u._id, u.name)}
                                                    style={{
                                                        background: "rgba(239, 68, 68, 0.1)",
                                                        color: "#ef4444",
                                                        border: "none",
                                                        padding: "8px",
                                                        borderRadius: "8px",
                                                        cursor: "pointer",
                                                        transition: "all 0.2s"
                                                    }}
                                                    onMouseOver={(e) => { e.currentTarget.style.background = "#ef4444"; e.currentTarget.style.color = "white" }}
                                                    onMouseOut={(e) => { e.currentTarget.style.background = "rgba(239, 68, 68, 0.1)"; e.currentTarget.style.color = "#ef4444" }}
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
