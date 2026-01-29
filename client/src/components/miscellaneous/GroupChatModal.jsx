import React, { useState } from "react";
import { ChatState } from "../../context/ChatProvider";
import axios from "axios";
import { toast } from "react-toastify";

const GroupChatModal = ({ children }) => {
    const [show, setShow] = useState(false);
    const [groupChatName, setGroupChatName] = useState();
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [searchResult, setSearchResult] = useState([]);
    const [loading, setLoading] = useState(false);

    const { user, chats, setChats } = ChatState();

    const handleGroup = (userToAdd) => {
        if (selectedUsers.includes(userToAdd)) {
            toast.warn("User already added");
            return;
        }
        setSelectedUsers([...selectedUsers, userToAdd]);
    };

    const handleSearch = async (query) => {
        setSearch(query);
        if (!query) return;

        try {
            setLoading(true);
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get(`/api/user?search=${query}`, config);
            setLoading(false);
            setSearchResult(data);
        } catch (error) {
            toast.error("Failed to fetch search results");
            setLoading(false);
        }
    };

    const handleDelete = (delUser) => {
        setSelectedUsers(selectedUsers.filter((sel) => sel._id !== delUser._id));
    };

    const handleSubmit = async () => {
        if (!groupChatName || selectedUsers.length < 2) {
            toast.warn("Please select at least 2 members for a group chat");
            return;
        }

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.post(
                `/api/chat/group`,
                {
                    name: groupChatName,
                    users: JSON.stringify(selectedUsers.map((u) => u._id)),
                },
                config
            );
            setChats([data, ...chats]);
            setShow(false);
            toast.success("New Group Chat Created!");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to create group");
        }
    };

    return (
        <>
            <span onClick={() => setShow(true)}>{children}</span>

            {show && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.4)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(4px)' }}>
                    <div className="auth-container" style={{ position: 'relative', background: 'white' }}>
                        <button onClick={() => setShow(false)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: '#f1f5f9', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
                        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--text-primary)', fontWeight: '800' }}>Create Group</h2>

                        <div style={{ marginBottom: '1.25rem' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'block' }}>Group Name</label>
                            <input
                                className="input-field"
                                style={{ marginBottom: 0 }}
                                placeholder="Enter group name"
                                onChange={(e) => setGroupChatName(e.target.value)}
                            />
                        </div>

                        <div style={{ marginBottom: '1.25rem' }}>
                            <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '0.5rem', display: 'block' }}>Add Members</label>
                            <input
                                className="input-field"
                                style={{ marginBottom: 0 }}
                                placeholder="Search by name or email"
                                onChange={(e) => handleSearch(e.target.value)}
                            />
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
                            {selectedUsers.map((u) => (
                                <div key={u._id} style={{ background: 'var(--accent-light)', color: 'var(--accent-color)', padding: '0.4rem 0.75rem', borderRadius: '10px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', border: '1px solid #ddd6fe' }}>
                                    {u.name}
                                    <span onClick={() => handleDelete(u)} style={{ cursor: 'pointer', opacity: 0.6 }}>✕</span>
                                </div>
                            ))}
                        </div>

                        <div style={{ maxHeight: '180px', overflowY: 'auto', marginBottom: '1.5rem', paddingRight: '0.25rem' }}>
                            {loading ? (
                                <div style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Searching...</div>
                            ) : (
                                searchResult?.length > 0 ? (
                                    searchResult.slice(0, 4).map((u) => (
                                        <div
                                            key={u._id}
                                            onClick={() => handleGroup(u)}
                                            style={{ padding: '0.875rem 1rem', background: '#f8fafc', borderRadius: '12px', marginBottom: '0.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem', border: '1px solid #e2e8f0', transition: 'all 0.2s' }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = '#f1f5f9'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = '#f8fafc'}
                                        >
                                            <img src={u.pic} alt={u.name} style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                                            <div>
                                                <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{u.name}</div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{u.email}</div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    search && <div style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No users found</div>
                                )
                            )}
                        </div>

                        <button className="btn" onClick={handleSubmit}>Create Group Chat</button>
                    </div>
                </div>
            )}
        </>
    );
};

export default GroupChatModal;
