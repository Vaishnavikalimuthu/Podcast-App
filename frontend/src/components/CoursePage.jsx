import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { askQuestion } from '../redux/courseSlice';

export default function CoursePage() {
  const location = useLocation();
  const { description, title } = location.state || {};
  const [question, setQuestion] = useState('');

  const dispatch = useDispatch();
  const { answer, loading, error } = useSelector((state) => state.course);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(askQuestion({ description, question }));
  };

  return (
    <div className="container my-4">
      <h2>Title of the Podcast - {title}</h2>
      <p className="text-muted"><b>Description - </b>{description}</p>

      <form onSubmit={handleSubmit} className="my-3">
        <label>Ask a question about this episode:</label>
        <input
          type="text"
          className="form-control my-2"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Enter your question about podcast"
          required
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Thinking...' : 'Ask Question'}
        </button>
      </form>

      {answer && (
        <div className="alert alert-success mt-3">
          <strong>Answer for your question:</strong> {answer}
        </div>
      )}

      {error && (
        <div className="alert alert-danger mt-3">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  );
}
