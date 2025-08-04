import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import './MovieDetail.css';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://ghibliapi.vercel.app/films/${id}`)
      .then(res => res.json())
      .then(data => {
        setMovie(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching movie detail:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!movie) return <div className="error-message">Movie not found</div>;

  return (
    <div className="movie-detail">
      <div className="movie-poster">
        <img 
          src={movie.image || '/placeholder-movie.jpg'} 
          alt={movie.title}
        />
      </div>
      <div className="movie-content">
        <h1>{movie.title}</h1>
        <div className="movie-meta">
          <span>{movie.release_date}</span>
          <span>{movie.running_time} mins</span>
          <span className="score">{movie.rt_score}%</span>
        </div>
        <p><strong>Director:</strong> {movie.director}</p>
        <p><strong>Producer:</strong> {movie.producer}</p>
        <div className="movie-description">
          <p>{movie.description}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;