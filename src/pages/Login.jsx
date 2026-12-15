import { useRef, useState } from "react"
import Header from "../components/Header"
import { checkValidData } from "../utils/validate";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../store/userSlice";

const Login = () => {
    const [isSignInForm, setIsSignInForm] = useState(true);
    const [isError, setIsError] = useState(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // Refs for form inputs
    const fullName = useRef(null);
    const email = useRef(null);
    const password = useRef(null);

    // Toggle between Sign In and Sign Up forms
    const toggleSignInForm = () => setIsSignInForm(!isSignInForm);
    
    // Handle form submission
    const handleButtonClick = () => {
       const validation = checkValidData(
                email.current.value, 
                password.current.value,
                fullName.current?.value,
                isSignInForm
            );
       setIsError(validation);

       // If validation fails, do not proceed with Firebase Authentication
       if(validation) return;

       // Firebase Authentication logic
       if(!isSignInForm){
            // Sign up logic
            createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
                .then((userCredential) => {
                    const user = userCredential.user;
                    console.log(user);
                    // Update profile with full name if provided
                    updateProfile(user, {
                        displayName: fullName.current.value,  
                        photoURL: "https://avatars.githubusercontent.com/u/105908157?v=4&size=64"
                    }).then(() => {
                        // Get the updated user information from auth.currentUser and dispatch to Redux store
                        const {uid, email, displayName, photoURL} = auth.currentUser;
                        dispatch(addUser({uid, email, displayName, photoURL}));
                        navigate("/browse");
                    }).catch((error) => {
                        setIsError(error.message);
                    });
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setIsError(errorCode + errorMessage)
                });
       }else{
            // Sign in logic
            signInWithEmailAndPassword(auth, email.current.value, password.current.value)
                .then((userCredential) => {
                    const user = userCredential.user;
                    console.log(user);
                    navigate("/browse");
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setIsError(errorCode + errorMessage)
                });
            }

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