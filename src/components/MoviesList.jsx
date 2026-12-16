import MovieCard from "./MovieCard"

const MoviesList = ({title, movies}) => {
  return (
    <>
        <h3>{title}</h3>
        <div className="movies-list">
            {movies?.map((movie) => <MovieCard key={movie.id} posterPath={movie.poster_path}/>) }
        </div>
    </>
  )
}

export default MoviesList