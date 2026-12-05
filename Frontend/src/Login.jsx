import './Login.css';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

function Login({ onLoginSuccess }) {
    const navigate = useNavigate();

    const [showRegister, setShowRegister] = useState(false);
    const [showLogin, setShowLogin] = useState(false);

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function login(event) {
        event.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:3000/api/auth/login",
                {
                    email,
                    password
                }, {
                withCredentials: true
            }
            );
            onLoginSuccess();
            navigate("/app");

            setUsername("");
            setEmail("");
            setPassword("");
            setShowRegister(false);
        }
        catch (error) {
            alert(
                error.response?.data?.message ||
                "Login failed"
            );
        }
    }

    async function register(event) {
        event.preventDefault();
        try {
            await axios.post(
                "http://localhost:3000/api/auth/register",
                {
                    username,
                    email,
                    password
                }

            );

            setUsername("");
            setEmail("");
            setPassword("");
            setShowRegister(false);
        }
        catch (error) {
            alert(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    }


    return (
        <div className="page">
            <div className="glow"></div>
            <div className="body">
                <div className="title">
                    <h1>AI CODE REVIEWER</h1>
                </div>
                <div className="description">
                    <h3><pre>Your code, reviewed before</pre>
                        <pre>anyone else reads it</pre></h3>
                    <pre>
                        <p>Automatically analyzes your code to catch bugs,</p>
                        <p> security issues, and style problems giving you fast,</p>
                        <p> consistent feedback before a human ever looks at it.</p>
                    </pre>
                </div>
                <div className="buttonContainer">
                    <button className="registerButton" onClick={() => setShowRegister(true)}>Register</button>
                    <button className="loginButton" onClick={() => setShowLogin(true)}>Login</button>
                </div>
                <div className="Working">
                    <h3>How it works?</h3>
                    <ul>
                        <li>
                            <span className="num">1</span>
                            <h2>Login</h2>
                            <p>Register or Login to acces</p>
                            <p>the code reviewer.</p>
                        </li>
                        <li>
                            <span className="num">2</span>
                            <h2>Get Code</h2>
                            <p> Paste your code.</p>
                        </li>
                        <li>
                            <span className="num">3</span>
                            <h2>Read the Review</h2>
                            <p>Issues grouped by severity.</p>
                            <p> Each with a suggested fix.</p>
                        </li>
                    </ul>
                </div>
            </div>


            {showRegister && (
                <div className="register">
                    <div className="registerPage">
                        <h2 className="registerTitle">Register</h2>
                        <button
                            className="closeButton"
                            onClick={() => setShowRegister(false)}
                        >
                            ×
                        </button>
                    </div>
                    <div className="registerInput">
                        <form onSubmit={register}>
                            <label htmlFor="username">Username</label>
                            <input type="text" placeholder="Enter your username" id="username" value={username} onChange={(e) => setUsername(e.target.value)}></input>

                            <label htmlFor="email">Email</label>
                            <input type="text" placeholder="Enter your email" id="email" value={email} onChange={(e) => setEmail(e.target.value)}></input>

                            <label htmlFor="password">Password</label>
                            <input type="password" id="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} ></input>
                            <button type="submit" className="registerButton">Register</button>
                        </form>

                    </div>
                </div>
            )
            }


            {
                showLogin && (
                    <div className="login">
                        <div className="loginPage">
                            <h2 className="loginTitle">LOGIN</h2>
                            <button
                                className="closeButton"
                                onClick={() => setShowLogin(false)}
                            >
                                ×
                            </button>
                        </div>
                        <div className="loginInput">
                            <form onSubmit={login}>
                                <label htmlFor="email">Email</label>
                                <input type="text" placeholder="Enter your email" id="email" value={email} onChange={(e) => setEmail(e.target.value)}></input>

                                <label htmlFor="password">Password</label>
                                <input type="password" placeholder="Enter your password" id="password" value={password} onChange={(e) => setPassword(e.target.value)}></input>
                                <button type="submit" className="loginButton">Login</button>
                            </form>

                        </div>
                    </div>
                )
            }
        </div >
    )
}

export default Login