
export const AVATAR_URL = "https://occ-0-3215-3662.1.nflxso.net/dnm/api/v6/SO2HoVCx33X8phZh2pZZmQ4QgNY/AAAABWdoQDrgD7cokEYrF-FVdgfoil5wiBMg6j3GeUjYY_av6C64opFSXOsJ5U8EF02G6SB6b4zUw4MSG6EtpQu8gUBg1Y5Bgs4.png?r=229"
export const LOGO_URL = "https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAS6l27Vlg_wxQ-yA9fRU5ACyEbvDusVWAvGSsm1FIsZ-I7pe9LWOTyLiZsiZnErgGXdsu47uK6pD6hEUP-KSSnGkP3XCE3mwQ21wKhpQXOyTYkX44jQUUpRDmdM8GLl8KfffPfJUTXk.svg"
export const BG_URL = "https://assets.nflxext.com/ffe/siteui/vlv3/8bb27017-c41b-40e2-b47d-263711819ff2/web/IN-en-20261207-TRIFECTA-perspective_ff5598ee-7dd4-458a-8775-5ac7ea6a1121_large.jpg"

export const NOW_PLAYING_API = "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1'"
export const VIDEO_API = "https://api.themoviedb.org/3/movie/movie_id/videos?language=en-IN'"

export const TOP_RATED_API = "https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1"
export const UPCOMING_API = "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1"
export const CDN_IMAGE_URL = "https://image.tmdb.org/t/p/w500/"

export const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: import.meta.env.VITE_TMDB_API_KEY
  }
};