import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import './TVShowsDetail.css';

const TVShowsDetail = () => {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`https://api.tvmaze.com/shows/${id}`)
      .then(response => {
        if (!response.ok) throw new Error('TV Show not found');
        return response.json();
      })
      .then(data => {
        setShow(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="tvshow-detail">
      <div className="tvshow-header">
        <img 
          src={show.image?.original || '/placeholder-tv.jpg'} 
          alt={show.name}
        />
        <div className="tvshow-meta">
          <h1>{show.name}</h1>
          <div className="meta-info">
            {show.rating.average && (
              <span className="rating">{show.rating.average}</span>
            )}
            <span>{show.language}</span>
            <span>{show.status}</span>
            <span>{show.premiered}</span>
          </div>
          <div className="genres">
            {show.genres.map(genre => (
              <span key={genre} className="genre-tag">{genre}</span>
            ))}
          </div>
        </div>
      </div>
      <div 
        className="tvshow-summary"
        dangerouslySetInnerHTML={{ __html: show.summary }}
      />
    </div>
  );
};

export default TVShowsDetail;