import { searchPodcasts } from '../api/api';

const SEARCH_REQUEST = 'search/SEARCH_REQUEST';
const SEARCH_SUCCESS = 'search/SEARCH_SUCCESS';
const SEARCH_FAILURE = 'search/SEARCH_FAILURE';

const initialState = {
  loading: false,
  error: null,
  results: [], 
};

export default function searchReducer(state = initialState, action) {
  switch (action.type) {
    case SEARCH_REQUEST:
      return { ...state, loading: true, error: null };
    case SEARCH_SUCCESS:
      return { ...state, loading: false, results: action.payload };
    case SEARCH_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

export const fetchSearchResults = (query) => async (dispatch) => {
  dispatch({ type: SEARCH_REQUEST });
  try {
    const { data } = await searchPodcasts(query);
    const shows = data.shows.items; 
    dispatch({ type: SEARCH_SUCCESS, payload: shows });
  } catch (err) {
    dispatch({
      type: SEARCH_FAILURE,
      payload: err.response?.data?.error || err.message,
    });
  }
};
