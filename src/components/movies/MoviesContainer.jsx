import MoviesList from "./MoviesList"
import { useSelector } from "react-redux";

const MoviesContainer = () => {
  const {nowPlaying, topRated, upComing} = useSelector((store) => store.movies);
  return (
    <>
        <MoviesList title={"Popular Movies"} movies={nowPlaying}/>
        <MoviesList title={"Top Rated Movies"} movies={topRated}/>
        <MoviesList title={"Upcoming Movies"} movies={upComing}/>
    </>
  )
}

export default MoviesContainer