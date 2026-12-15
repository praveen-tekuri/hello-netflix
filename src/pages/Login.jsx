import { useRef, useState } from "react"
import Header from "../components/Header"

const Login = () => {
    const [isSignInForm, setIsSignInForm] = useState(true);
    const fullName = useRef(null);
    const email = useRef(null);
    const password = useRef(null);

    const toggleSignInForm = () => setIsSignInForm(!isSignInForm);

    return (
        <div className="login">
            <Header/>
            <form onSubmit={(e) => e.preventDefault()} className="login__form">
                {!isSignInForm && <input ref={fullName} placeholder="Full Name" type="text" name="name" />}
                <input ref={email} placeholder="Email" type="email" name="email" />
                <input ref={password} placeholder="Password" type="password" name="password" />
                <button>{isSignInForm ? "Sign In" : "Sign Up"}</button>
            </form>
            <div className="login__link">
                <p onClick={toggleSignInForm}>{isSignInForm ? "New to netflix? Sign up now": "Already Registered? Sign in now"}</p>
            </div>
        </div>
  )
}

export default Login