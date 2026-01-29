import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Login from "../components/Authentication/Login";
import Signup from "../components/Authentication/Signup";

const HomePage = () => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("userInfo"));
        if (user) navigate("/chats");
    }, [navigate]);

    return (
        <div className="auth-container">
            <h1 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2.5rem', fontWeight: '800', background: 'linear-gradient(to right, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Varta
            </h1>

            <div style={{ display: 'flex', marginBottom: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '4px' }}>
                <button
                    onClick={() => setIsLogin(true)}
                    style={{ flex: 1, padding: '0.6rem', border: 'none', borderRadius: '10px', background: isLogin ? 'var(--accent-color)' : 'transparent', color: isLogin ? 'var(--primary-bg)' : 'var(--text-secondary)', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s' }}
                >
                    Login
                </button>
                <button
                    onClick={() => setIsLogin(false)}
                    style={{ flex: 1, padding: '0.6rem', border: 'none', borderRadius: '10px', background: !isLogin ? 'var(--accent-color)' : 'transparent', color: !isLogin ? 'var(--primary-bg)' : 'var(--text-secondary)', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s' }}
                >
                    Sign Up
                </button>
            </div>

            {isLogin ? <Login /> : <Signup />}
        </div>
    );
};

export default HomePage;
