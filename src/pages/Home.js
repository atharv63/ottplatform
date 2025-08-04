import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import './Home.css';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://ghibliapi.vercel.app/films')
      .then(response => response.json())
      .then(data => {
        setMovies(data.slice(0, 6));
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching movies:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Discover the Magic of Studio Ghibli</h1>
          <p>Explore our collection of beloved animated films and TV shows</p>
          <div className="hero-buttons">
            <Link to="/movies" className="btn btn-secondary">Browse Movies</Link>
            <Link to="/tv-shows" className="btn btn-secondary">Explore TV Shows</Link>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <h2>Featured Movies</h2>
        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="movie-grid">
            {movies.map(movie => (
              <div className="movie-card" key={movie.id}>
                <Link to={`/movies/${movie.id}`}>
                  <div className="card-image">
                    <img 
                      src={movie.image || '/placeholder-movie.jpg'} 
                      alt={movie.title} 
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = '/placeholder-movie.jpg';
                      }}
                    />
                    <div className="card-overlay">
                      <span className="card-score">{movie.rt_score}%</span>
                    </div>
                  </div>
                  <div className="card-content">
                    <h3>{movie.title}</h3>
                    <p className="card-year">{movie.release_date}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;