import { useDispatch } from "react-redux";
import { addUpcoming } from "../store/moviesSlice";
import { API_OPTIONS, UPCOMING_API } from "./constants";
import { useEffect } from "react";
  
  const useFetchUpcoming = () => {
    const dispatch = useDispatch();

    const fetchMovies = async() => {
        try {
          const resp = await fetch(UPCOMING_API, API_OPTIONS);
          if(!resp.ok) throw new Error("Failed to fetch popular movies");
          const json = await resp.json();
          dispatch(addUpcoming(json?.results));
        } catch (error) {
          console.log(error);
        }
    }

    useEffect(() => {
      fetchMovies();
    },[])
  }

  export default useFetchUpcoming;