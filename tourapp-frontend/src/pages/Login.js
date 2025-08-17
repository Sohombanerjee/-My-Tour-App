
import React, { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import LoadingSpinner from "../components/UIElements/LoadingSpinner";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const[isLoading, setIsLoading]= useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setIsLoading(true);
            const res = await axios.post("http://localhost:8185/api/users/login", {
                email,
                password
            });

            if (res.status === 200) {
                const userData = res.data;
              
                // Save to localStorage
                localStorage.setItem("isLoggedIn", "true");
                localStorage.setItem("userEmail", userData.email);
                localStorage.setItem("userRole", userData.role); // e.g., "USER" or "ADMIN"
                localStorage.setItem("userId", userData.id); // set after successful login

                toast.success("Login successful!");
                // Redirect to dashboard or home
                window.location.href = "/tours";
              }
        setIsLoading(false);
        } catch (err) {
            toast.error("Invalid email or password");
            setIsLoading(false);
        }
    }

    return (
        <div className="login-container">
            <form onSubmit={handleLogin}>
                <p>Email: <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></p>
                <p>Password: <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></p>
                <button type="submit">Login</button>
                <Toaster position="bottom-right" />
            </form>
             {isLoading && <LoadingSpinner asOverlay />}
        </div>
    );
}

export default Login;
