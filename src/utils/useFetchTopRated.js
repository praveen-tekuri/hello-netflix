import { useDispatch } from "react-redux";
import { addTopRated } from "../store/moviesSlice";
import { API_OPTIONS, TOP_RATED_API, } from "./constants";
import { useEffect } from "react";
  
  const useFetchTopRated = () => {
    const dispatch = useDispatch();

    const fetchMovies = async() => {
        try {
          const resp = await fetch(TOP_RATED_API, API_OPTIONS);
          if(!resp.ok) throw new Error("Failed to fetch popular movies");
          const json = await resp.json();
          dispatch(addTopRated(json?.results));
        } catch (error) {
          console.log(error);
        }
    }

    useEffect(() => {
      fetchMovies();
    },[])
  }

  export default useFetchTopRated;