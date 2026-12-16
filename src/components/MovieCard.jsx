
const MovieCard = ({posterPath}) => {
  if(!posterPath) return null;
  return (
    <div className="movie-card">
        <img src={"https://image.tmdb.org/t/p/w500/" + posterPath} alt="" />
    </div>
  )
}

export default MovieCard