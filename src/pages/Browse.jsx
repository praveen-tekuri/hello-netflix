import { useDispatch, useSelector } from "react-redux";
import Header from "../components/Header"
import { removeUser } from "../store/userSlice";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";

const Browse = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  
  // Handle user sign out
  const handleSignOut = () => {
      signOut(auth).then(() => {
          dispatch(removeUser());
      }).catch((error) => {
          console.log(error);
      });
  }

  return (
    <div className="main">
        <div className="main__header">
            <Header/>
            <div className="profile">
                <img className="profile__image" src={`${user?.photoURL}`} alt="profile" />
                <p className="profile__name">{user?.displayName}</p>
                <button onClick={handleSignOut}>Sign Out</button>
            </div>
        </div>
    </div>
  )
}

export default Browse