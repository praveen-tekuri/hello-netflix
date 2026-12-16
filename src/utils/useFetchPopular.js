import { useDispatch } from "react-redux";
import { addNowPlaying } from "../store/moviesSlice";
import { API_OPTIONS, NOW_PLAYING_API } from "./constants";
import { useEffect } from "react";
  
  const useFetchPopular = () => {
    const dispatch = useDispatch();

    const fetchMovies = async() => {
        try {
          const resp = await fetch(NOW_PLAYING_API, API_OPTIONS);
          if(!resp.ok) throw new Error("Failed to fetch popular movies");
          const json = await resp.json();
          dispatch(addNowPlaying(json?.results));
        } catch (error) {
          console.log(error);
        }
    }

    useEffect(() => {
      fetchMovies();
    },[])
  }

  export default useFetchPopular;