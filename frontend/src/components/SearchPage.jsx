import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSearchResults } from '../redux/searchSlice';
import { Link } from 'react-router-dom';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();
  const { loading, error, results } = useSelector((state) => state.search);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() !== '') {
      dispatch(fetchSearchResults(query.trim()));
    }
  };

  return (
    <div className="container my-4">
      <h2 className="mb-4">Search Podcasts</h2>

      <form onSubmit={handleSearch} className="d-flex mb-4">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Enter keywords..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </form>

      {loading && <div className="alert alert-info">Searching...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        {results.map((show) => (
          <div className="col-md-6 mb-4" key={show.id}>
            <Link to={`/podcast/${show.id}`} className="text-decoration-none text-dark">
              <div className="card h-100">
                <div className="row g-0">
                  {show.images[0] && (
                    <div className="col-4">
                      <img
                        src={show.images[0].url}
                        alt={show.name}
                        className="img-fluid rounded-start"
                      />
                    </div>
                  )}
                  <div className="col-8">
                    <div className="card-body">
                      <h5 className="card-title">{show.name}</h5>
                      <p className="card-text">
                        <small className="text-muted">{show.publisher}</small>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
