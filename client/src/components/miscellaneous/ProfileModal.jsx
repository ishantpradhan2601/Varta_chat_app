import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ChatState } from "../../context/ChatProvider";
import { X, Camera, Loader2 } from "lucide-react";

const ProfileModal = ({ children }) => {
    const [show, setShow] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [loading, setLoading] = useState(false);
    const { user, setUser } = ChatState();

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.type.startsWith("image/")) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            toast.warn("Please select a valid image file.");
        }
    };

    const handleUpdate = async () => {
        if (!selectedFile) {
            toast.warn("Please select a new profile picture first.");
            return;
        }

        try {
            setLoading(true);
            const formData = new FormData();
            formData.append("pic", selectedFile);

            const config = {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const { data } = await axios.put(
                "/api/user/profile",
                formData,
                config
            );

            // Update local storage and state
            localStorage.setItem("userInfo", JSON.stringify(data));
            setUser(data);

            setLoading(false);
            setShow(false);
            toast.success("Profile picture updated successfully!");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update profile picture");
            setLoading(false);
        }
    };

    return (
        <>
            <span onClick={() => setShow(true)} style={{ cursor: 'pointer' }}>{children}</span>

            {show && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.4)', zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(4px)' }}>
                    <div className="auth-container" style={{ position: 'relative', background: 'white', maxWidth: '400px', textAlign: 'center' }}>
                        <button onClick={() => setShow(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: '#f1f5f9', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={18} /></button>

                        <h2 style={{ marginBottom: '1.5rem', fontWeight: '800' }}>Your Profile</h2>

                        <div style={{ position: 'relative', width: '150px', height: '150px', margin: '0 auto 2rem' }}>
                            <img
                                src={previewUrl || user.pic}
                                alt={user.name}
                                style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--accent-light)' }}
                            />
                            <label
                                htmlFor="file-upload"
                                style={{
                                    position: 'absolute',
                                    bottom: '5px',
                                    right: '5px',
                                    background: 'var(--accent-color)',
                                    color: 'white',
                                    padding: '8px',
                                    borderRadius: '50%',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                                }}
                            >
                                <Camera size={18} />
                                <input
                                    id="file-upload"
                                    type="file"
                                    style={{ display: 'none' }}
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </label>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.25rem' }}>{user.name}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{user.email}</p>
                        </div>

                        <button
                            className="btn"
                            onClick={handleUpdate}
                            disabled={loading || !selectedFile}
                            style={{ opacity: (loading || !selectedFile) ? 0.7 : 1 }}
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : "Save Changes"}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default ProfileModal;
