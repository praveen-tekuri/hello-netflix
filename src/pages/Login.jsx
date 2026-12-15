import { useRef, useState } from "react"
import Header from "../components/Header"
import { checkValidData } from "../utils/validate";

const Login = () => {
    const [isSignInForm, setIsSignInForm] = useState(true);
    const [isError, setIsError] = useState(null);

    const fullName = useRef(null);
    const email = useRef(null);
    const password = useRef(null);

    const toggleSignInForm = () => setIsSignInForm(!isSignInForm);
    
    const handleButtonClick = () => {
       const validation = checkValidData(
                email.current.value, 
                password.current.value,
                fullName.current?.value,
                isSignInForm
            );
       setIsError(validation);
    }
    return (
        <div className="login">
            <Header/>
            <div className="login__form">
                <form onSubmit={(e) => e.preventDefault()}>
                    {!isSignInForm && <input ref={fullName} placeholder="Full Name" type="text" name="name" />}
                    <input ref={email} placeholder="Email" type="email" name="email" />
                    <input ref={password} placeholder="Password" type="password" name="password" />
                    <button onClick={handleButtonClick}>{isSignInForm ? "Sign In" : "Sign Up"}</button>
                </form>
                <div className="login__error">
                    <p>{isError}</p>
                </div>
                <div className="login__link">
                    <p onClick={toggleSignInForm}>{isSignInForm ? "New to netflix? Sign up now": "Already Registered? Sign in now"}</p>
                </div>
            </div>
        </div>
  )
}

export default Login