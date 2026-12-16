import { onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { auth } from "../utils/firebase";
import { addUser, removeUser } from "../store/userSlice";
import { useNavigate } from "react-router-dom";
import { BG_URL, LOGO_URL } from "../utils/constants";

const Header = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

    // Handle user sign out
    const handleSignOut = () => {
        signOut(auth).then(() => {
            dispatch(removeUser());
        }).catch((error) => {
            console.log(error);
        });
    }

  useEffect(() => {
      // It will be called whenever the authentication state changes (user signs in or out)
      const unsubscribe = onAuthStateChanged(auth, (user) => {
          if (user) {
              // User is signed in
              const {uid, email, displayName, photoURL} = user;
              dispatch(addUser({uid, email, displayName, photoURL}))
              navigate("/browse") // Navigate to the browse page if the user is signed in
          } else {
              // User is signed out
              dispatch(removeUser());
              navigate("/") // Navigate to the login page if the user is signed out
          }
      });
      return () => unsubscribe(); // Cleanup the listener on component unmount
  },[])

  return (
    <div className="header">
        <div className="header__logo">
            <img src={LOGO_URL} alt="logo" />
        </div>
        {!user && (<div className="header__bg-image">
            <img src={BG_URL} alt="bg-image" />
        </div>)}
         {user && (<div className="profile">
            <img className="profile__image" src={`${user?.photoURL}`} alt="profile" />
            <p className="profile__name">{user?.displayName}</p>
            <button onClick={handleSignOut}>Sign Out</button>
        </div>)}
    </div>
  )
}

export default Header