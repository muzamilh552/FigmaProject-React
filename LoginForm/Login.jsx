import React from 'react';
import './Login.css'
import { IoIosEye } from "react-icons/io";

function Login() {
    return (
        <div>
            <form className="form">

                <div className="email">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Example@gmail.com"
                    />
                    <p id="emailErr"></p>
                </div>

                <div className="password disflex">
                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        type="password"
                        placeholder="At least 8 characters"
                    />
                    <IoIosEye className='eye' />
                    <p id="passwordErr"></p>
                </div>

                <div className="forget">
                    <a href="">Forgot Password?</a>
                </div>

                <div className="signIn">
                    <button id="btnSignIn">Sign in</button>
                </div>

            </form>
        </div>
    );
}

export default Login;
