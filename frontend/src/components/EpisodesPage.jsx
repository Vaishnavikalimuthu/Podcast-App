import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEpisodesAction } from '../redux/episodesSlice';

export default function EpisodesPage() {
  const { showId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [playingId, setPlayingId] = useState(null);

  const { loading, error, episodes } = useSelector((state) => state.episodes);

  useEffect(() => {
    if (showId) {
      dispatch(fetchEpisodesAction(showId));
    }
  }, [dispatch, showId]);

  const handleNavigate = (ep) => {
    navigate('/course', {
      state: {
        description: ep.description || ep.html_description || '',
        title: ep.name,
        audioUrl: ep.audio_preview_url || '',
        type: 'question',
      },
    });
  };

  const handlePlay = (id) => {
    setPlayingId(id);
  };

  return (
    <div className="container my-4">
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>
        ← Back to Search
      </button>

      <h2 className="mb-4">Episodes</h2>

      {loading && <div className="alert alert-info">Loading episodes...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="list-group">
        {episodes.map((ep) => (
          <div key={ep.id} className="list-group-item">
            <h5>{ep.name}</h5>
            <p className="text-muted">
              {ep.description
                ? ep.description.substring(0, 100) + '…'
                : ep.html_description
                ? ep.html_description.replace(/<[^>]+>/g, '').substring(0, 100) + '…'
                : 'No description available.'}
            </p>

            {ep.audio_preview_url && (
              <audio
                controls
                onPlay={() => handlePlay(ep.id)}
                autoPlay={playingId === ep.id}
                style={{ width: '100%' }}
              >
                <source src={ep.audio_preview_url} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            )}

            <div className="mt-2">
              <button
                className="btn btn-outline-success"
                onClick={() => handleNavigate(ep)}
              >
                Ask a Question
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
