import { useDispatch } from "react-redux";
import Header from "../components/Header"
import { removeUser } from "../store/userSlice";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";

const Browse = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Handle user sign out
  const handleSignOut = () => {
      signOut(auth).then(() => {
          dispatch(removeUser());
          navigate("/")
      }).catch((error) => {
          console.log(error);
      });
  }

  return (
    <div className="main">
        <div className="main__header">
            <Header/>
            <div className="profile">
              <img src="https://avatars.githubusercontent.com/u/105908157?v=4&size=64" alt="profile" />
              <button onClick={handleSignOut}>Sign Out</button>
            </div>
        </div>
    </div>
  )
}

export default Browse