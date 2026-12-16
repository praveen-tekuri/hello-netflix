
import useFetchBannerVideo from "../../utils/useFetchBannerVideo";

const BannerVideo = ({movieId}) => {
  const trailerKey = useFetchBannerVideo(movieId);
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