import Header from "../components/Header"
import BannerVideoContainer from "../components/banner/BannerVideoContainer";
import MoviesContainer from "../components/movies/MoviesContainer";
import useFetchPopular from "../utils/useFetchPopular";
import useFetchTopRated from "../utils/useFetchTopRated";
import useFetchUpcoming from "../utils/useFetchUpcoming";

const Browse = () => {

  useFetchPopular();
  useFetchTopRated();
  useFetchUpcoming(); 

  return (
    <div className="main">
        <Header/>
        <div className="main__banner-container">
            <BannerVideoContainer/>
        </div>
        <div className="main__movies-container">
            <MoviesContainer/>
        </div>
    </div>
  )
}

export default Browse