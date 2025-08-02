import { fetchEpisodes as apiFetchEpisodes } from '../api/api';

const EPISODES_REQUEST = 'episodes/EPISODES_REQUEST';
const EPISODES_SUCCESS = 'episodes/EPISODES_SUCCESS';
const EPISODES_FAILURE = 'episodes/EPISODES_FAILURE';

const initialState = {
  loading: false,
  error: null,
  episodes: [],
};

export default function episodesReducer(state = initialState, action) {
  switch (action.type) {
    case EPISODES_REQUEST:
      return { ...state, loading: true, error: null };
    case EPISODES_SUCCESS:
      return { ...state, loading: false, episodes: action.payload };
    case EPISODES_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

export const fetchEpisodesAction = (showId) => async (dispatch) => {
  dispatch({ type: EPISODES_REQUEST });
  try {
    const { data } = await apiFetchEpisodes(showId);
    const episodesList = data.items;
    dispatch({ type: EPISODES_SUCCESS, payload: episodesList });
  } catch (err) {
    dispatch({
      type: EPISODES_FAILURE,
      payload: err.response?.data?.error || err.message,
    });
  }
};
