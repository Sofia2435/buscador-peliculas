import { useState, useEffect } from 'react';
import SearchMovie from './components/SearchMovie';

function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  
  // Pega aquí tu "API Read Access Token" de la web de TMDb
  const API_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwZDQwMzYzMTg0NzFmZDdlZjI4ZDBmZjI5NGUyMTlhYyIsIm5iZiI6MTc3OTg0NzA3My4wODgsInN1YiI6IjZhMTY0ZmExZjcxOTc2OWE1YzkwZjM5YiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.WU5aPKIxqdePEIHHWQF1M-B5CJJqffBBVODQVj6hEMw';

  useEffect(() => {
    if (query.length > 2) {
      fetch(`https://api.themoviedb.org/3/search/movie?query=${query}&language=es-ES`, {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${API_TOKEN}`
        }
      })
        .then(res => res.json())
        .then(data => {
          if (data.results) setMovies(data.results);
        })
        .catch(err => console.error(err));
    } else {
      setMovies([]);
    }
  }, [query]);

  return <SearchMovie query={query} setQuery={setQuery} movies={movies} />;
}

export default App;