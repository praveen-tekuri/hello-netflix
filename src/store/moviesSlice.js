import { createSlice } from "@reduxjs/toolkit";

const moviesSlice = createSlice({
    name: "movies",
    initialState: {
        nowPlaying: null,
        topRated: null,
        upComing: null,
    },
    reducers: {
        addNowPlaying: (state, action) => {
            state.nowPlaying = action.payload;
        },
        addTopRated: (state, action) => {
            state.topRated = action.payload
        },
        addUpcoming: (state, action) => {
            state.upComing = action.payload
        }
    }
})

export const {addNowPlaying, addTopRated, addUpcoming} = moviesSlice.actions;
export default moviesSlice.reducer;