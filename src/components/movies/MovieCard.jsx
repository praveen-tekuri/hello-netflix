import { CDN_IMAGE_URL } from "../../utils/constants";

const MovieCard = ({posterPath}) => {
  if(!posterPath) return null;
  return (
    <div className="movie-card">
        <img src={CDN_IMAGE_URL + posterPath} alt="" />
    </div>
  )
}

export default MovieCard