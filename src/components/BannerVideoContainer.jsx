import { useSelector } from "react-redux"
import BannerContent from "./BannerContent"
import BannerVideo from "./BannerVideo"

const BannerVideoContainer = () => {
  const nowPlaying = useSelector((store) => store.movies?.nowPlaying);

  if(!nowPlaying) return;

  const {original_title, overview, id} = nowPlaying[2];
    
  return (
    <div className="banner">
        <BannerContent title={original_title} content={overview.slice(0, 200)}/>
        <BannerVideo movieId = {id}/>
    </div>
  )
}

export default BannerVideoContainer