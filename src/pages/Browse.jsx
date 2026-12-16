import { useDispatch, useSelector } from "react-redux";
import Header from "../components/Header"
import { removeUser } from "../store/userSlice";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { API_OPTIONS, NOW_PLAYING_API } from "../utils/constants";
import { useEffect } from "react";
import { addNowPlaying } from "../store/moviesSlice";
import BannerVideoContainer from "../components/BannerVideoContainer";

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

  // Get Now Playing movies and update the moviesSlice
  const fetchNowPlaying = async() => {
    const resp = await fetch(NOW_PLAYING_API, API_OPTIONS);
    const json = await resp.json();
    dispatch(addNowPlaying(json?.results));
  }

  useEffect(() => {
    fetchNowPlaying();
  },[])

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
        <div className="main__banner-container">
            <BannerVideoContainer/>
        </div>
    </div>
  )
}

export default Browse