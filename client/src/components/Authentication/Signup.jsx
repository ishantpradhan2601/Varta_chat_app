import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ChatState } from "../../context/ChatProvider";

const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmpassword, setConfirmpassword] = useState("");
    const [pic, setPic] = useState();
    const [loading, setLoading] = useState(false);
    const { setUser } = ChatState();
    const navigate = useNavigate();

    const postDetails = (file) => {
        if (!file) return;
        if (file.type.startsWith("image/")) {
            setPic(file);
        } else {
            toast.warn("Please select a valid image file.");
        }
    };

    const submitHandler = async () => {
        setLoading(true);
        if (!name || !email || !password || !confirmpassword) {
            toast.warn("Please Fill all the Fields");
            setLoading(false);
            return;
        }
        if (password !== confirmpassword) {
            toast.warn("Passwords Do Not Match");
            setLoading(false);
            return;
        }

        try {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("email", email);
            formData.append("password", password);
            if (pic) formData.append("pic", pic);

            const config = {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            };
            const { data } = await axios.post(
                "/api/user",
                formData,
                config
            );
            toast.success("Registration Successful");
            localStorage.setItem("userInfo", JSON.stringify(data));
            setUser(data);
            setLoading(false);
            navigate("/chats");
        } catch (error) {
            toast.error(error.response?.data?.message || "Registration Failed");
            setLoading(false);
        }
    };

    return (
        <div>
            <input
                className="input-field"
                placeholder="Full Name"
                onChange={(e) => setName(e.target.value)}
            />
            <input
                className="input-field"
                placeholder="Email Address"
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                className="input-field"
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
            />
            <input
                className="input-field"
                type="password"
                placeholder="Confirm Password"
                onChange={(e) => setConfirmpassword(e.target.value)}
            />
            <input
                className="input-field"
                type="file"
                p={1.5}
                accept="image/*"
                onChange={(e) => postDetails(e.target.files[0])}
            />
            <button className="btn" onClick={submitHandler} disabled={loading}>
                {loading ? "Signing up..." : "Sign Up"}
            </button>
        </div>
    );
};

export default Signup;
