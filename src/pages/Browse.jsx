import { useDispatch, useSelector } from "react-redux";
import Header from "../components/Header"
import { removeUser } from "../store/userSlice";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { API_OPTIONS, NOW_PLAYING_API } from "../utils/constants";
import { useEffect } from "react";
import { addNowPlaying, addTopRated, addUpcoming } from "../store/moviesSlice";
import BannerVideoContainer from "../components/BannerVideoContainer";
import MoviesContainer from "../components/MoviesContainer";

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

  // Get Top Rated movies and update the moviesSlice
  const fetchTopRated = async() => {
    const resp = await fetch("https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1", API_OPTIONS);
    const json = await resp.json();
    dispatch(addTopRated(json?.results));
  }
  
  // Get Popular movies and update the moviesSlice
  const fetchUpcoming = async() => {
    const resp = await fetch("https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1", API_OPTIONS);
    const json = await resp.json();
    dispatch(addUpcoming(json?.results));
  }
  
  useEffect(() => {
    fetchNowPlaying();
  },[])

  useEffect(() => {
    fetchTopRated();
  },[])

  useEffect(() => {
    fetchUpcoming();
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
        <div className="main__movies-container">
            <MoviesContainer/>
        </div>
    </div>
  )
}

export default Browse