import MoviesList from "./MoviesList"
import { useSelector } from "react-redux";

const MoviesContainer = () => {
  const {nowPlaying, topRated, upComing} = useSelector((store) => store.movies);
  return (
    <>
        <MoviesList title={"Popular"} movies={nowPlaying}/>
        <MoviesList title={"Top Rated"} movies={topRated}/>
        <MoviesList title={"Upcoming"} movies={upComing}/>
    </>
  )
}

export default MoviesContainer