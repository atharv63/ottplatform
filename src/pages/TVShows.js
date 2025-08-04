import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import './TVShows.css';

const TVShows = () => {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.tvmaze.com/shows')
      .then(response => response.json())
      .then(data => {
        setShows(data.slice(0, 30));
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching shows:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="tvshows-page">
      <h1>Popular TV Shows</h1>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="shows-grid">
          {shows.map((show) => (
            <div className="show-card" key={show.id}>
              <Link to={`/tv-shows/${show.id}`}>
                <img 
                  src={show.image?.medium || '/placeholder-tv.jpg'} 
                  alt={show.name}
                />
                <div className="show-info">
                  <h3>{show.name}</h3>
                  {show.rating.average && (
                    <span className="rating">{show.rating.average}</span>
                  )}
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TVShows;