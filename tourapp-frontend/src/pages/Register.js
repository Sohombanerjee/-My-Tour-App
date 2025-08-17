
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import LoadingSpinner from "../components/UIElements/LoadingSpinner";


function Registration() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    

    const getName = (e) => {
        setName(e.target.value);
        toast.success(name);
    }

    const getEmail = (e) => {
        setEmail(e.target.value);
        toast.success(email);
    }

    const getPassword = (e) => {
        setPassword(e.target.value);
        toast.success(password);
    }

    // const getRole = (e) => {
    //     setRole(e.target.value);
    //     toast.success(role);
    // }

    // const registerUser = (e) => {
    //     e.preventDefault();
    //     toast.success("Registered as " + role);
    //     toast.success("Name: " + name);
    //     toast.success("Email: " + email);
    // }
    const registerUser = async (e) => {
        e.preventDefault();
    
        try {
            setIsLoading(true);
            const response = await axios.post("http://localhost:8185/api/users/create", {
                name: name,
                email: email,
                password: password,
                role:"customer" 
            });
    
            toast.success("Registration Successful!");
            window.location.href = "/login";
            console.log(response.data);
        } catch (error) {
            setIsLoading(false);
            console.error("Error registering user:", error);
            toast.error("Registration failed. Try again.");
        }
    };
    

    return (
        
   

        <div className="register-container">
             {isLoading && <LoadingSpinner asOverlay />}
            <form onSubmit={registerUser}>
                <p>Name: <input type="text" onChange={getName} /></p>
                <p>Email: <input type="email" onChange={getEmail} /></p>
                <p>Password: <input type="password" onChange={getPassword} /></p>
                <p><button type="submit">Register</button></p>
                <Toaster position="bottom-right" />
            </form>
        </div>
    );
}

export default Registration;
