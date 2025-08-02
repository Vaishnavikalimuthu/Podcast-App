import { configureStore } from '@reduxjs/toolkit';
import searchReducer from './searchSlice';
import episodesReducer from './episodesSlice';
import courseReducer from './courseSlice';

const store = configureStore({
  reducer: {
    search: searchReducer,
    episodes: episodesReducer,
    course: courseReducer,
  },
  
});

export default store;
