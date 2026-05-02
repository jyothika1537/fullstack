import React, { useContext, useState } from 'react';
import './Signin.css';
import axios from 'axios';
import { AuthContext } from '../Context/AuthContext.js';
import Switch from '@material-ui/core/Switch';

function Signin() {
    const [isStudent, setIsStudent] = useState(true);
    const [admissionId, setAdmissionId] = useState("");
    const [employeeId, setEmployeeId] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { dispatch } = useContext(AuthContext);

    // ✅ Direct backend URL (NO ENV CONFUSION)
    const API_URL = "http://localhost:5000/";

    // 🔥 LOGIN FUNCTION
    const loginCall = async (userCredential) => {
        dispatch({ type: "LOGIN_START" });
        try {
            const res = await axios.post(API_URL + "api/auth/signin", userCredential);

            dispatch({ type: "LOGIN_SUCCESS", payload: res.data });

            // ✅ Redirect after success
            window.location.href = "/";

        } catch (err) {
            console.log(err);
            dispatch({ type: "LOGIN_FAILURE" });
            setError("Wrong Email / ID or Password");
        }
    };

    // 🔥 FORM SUBMIT
    const handleForm = (e) => {
        e.preventDefault();

        if (!password) {
            setError("Password required");
            return;
        }

        if (email) {
            // ✅ LOGIN USING EMAIL
            loginCall({ email, password });

        } else if (isStudent) {
            // ✅ LOGIN USING ADMISSION ID
            loginCall({ admissionId, password });

        } else {
            // ✅ LOGIN USING EMPLOYEE ID
            loginCall({ employeeId, password });
        }
    };

    return (
        <div className='signin-container'>
            <div className="signin-card">
                <form onSubmit={handleForm}>
                    <h2 className="signin-title">Log in</h2>
                    <p className="line"></p>

                    <div className="persontype-question">
                        <p>Are you a Staff member?</p>
                        <Switch
                            onChange={() => setIsStudent(!isStudent)}
                            color="primary"
                        />
                    </div>

                    <div className="error-message">
                        <p style={{ color: "red" }}>{error}</p>
                    </div>

                    <div className="signin-fields">

                        {/* EMAIL */}
                        <label><b>Email</b></label>
                        <input
                            className='signin-textbox'
                            type="email"
                            placeholder="Enter Email"
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        {/* STUDENT */}
                        {isStudent && (
                            <>
                                <label><b>Admission ID</b></label>
                                <input
                                    className='signin-textbox'
                                    type="text"
                                    placeholder="Enter Admission ID"
                                    onChange={(e) => setAdmissionId(e.target.value)}
                                />
                            </>
                        )}

                        {/* STAFF */}
                        {!isStudent && (
                            <>
                                <label><b>Employee ID</b></label>
                                <input
                                    className='signin-textbox'
                                    type="text"
                                    placeholder="Enter Employee ID"
                                    onChange={(e) => setEmployeeId(e.target.value)}
                                />
                            </>
                        )}

                        {/* PASSWORD */}
                        <label><b>Password</b></label>
                        <input
                            className='signin-textbox'
                            type="password"
                            placeholder="Enter Password"
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                    </div>

                    <button className="signin-button">Log In</button>

                    <a className="forget-pass" href="#home">Forgot password?</a>
                </form>

                <div className='signup-option'>
                    <p className="signup-question">
                        Don't have an account? Contact Librarian
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Signin;