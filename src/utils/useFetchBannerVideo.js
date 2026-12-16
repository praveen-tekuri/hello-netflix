import { useEffect, useState } from "react";
import { API_OPTIONS } from "./constants";

const useFetchBannerVideo = (movieId) => {
    const [trailerKey, setTrailerKey] = useState([]);

    const fetchTrailer = async() => {
        try {
            const resp = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US'`, API_OPTIONS);
            if(!resp.ok) throw new Error("Failed to fetch trailer");
            const json = await resp.json();
            const filterTrailerVideo = json.results.filter((video) => video.type === "Trailer");
            const trailer = filterTrailerVideo.length ? filterTrailerVideo[0]: json.results[0];
            setTrailerKey(trailer.key);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchTrailer();
    },[])

    return trailerKey;
}

export default useFetchBannerVideo;