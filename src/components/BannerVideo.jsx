import { useEffect, useState } from "react";
import { API_OPTIONS } from "../utils/constants";

const BannerVideo = ({movieId}) => {
    const [trailerKey, setTrailerKey] = useState("");

    const fetchVideos = async() => {
      const resp = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US'`, API_OPTIONS);
      const json = await resp.json();
      const filterTrailerVideo = json.results.filter((video) => video.type === "Trailer");
      const trailer = filterTrailerVideo.length ? filterTrailerVideo[0]: json.results[0];
      setTrailerKey(trailer.key);
    }
    
    useEffect(() => {
        fetchVideos();
    },[])

  return (
    <div className="banner__video">
         <iframe 
            src={`https://www.youtube.com/embed/${trailerKey}?controls=0&autoplay=1&mute=1`}
            title="YouTube video player" 
         >
        </iframe>
    </div>
  )
}

export default BannerVideo