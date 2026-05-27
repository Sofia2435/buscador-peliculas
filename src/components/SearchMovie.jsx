import styles from './searchMovie.module.css';

function SearchMovie({ query, setQuery, movies }) {
  return (
    <div className={styles.container}>
      <h1>Buscador de Películas</h1>
      <input 
        className={styles.searchBar}
        placeholder="Buscar película..." 
        value={query}
        onChange={(e) => setQuery(e.target.value)} 
      />
      
      <div className={styles.grid}>
        {movies.map((movie) => (
          <div key={movie.id} className={styles.card}>
            <img 
              src={movie.poster_path ? `https://image.tmdb.org/t/p/w200${movie.poster_path}` : "https://via.placeholder.com/200"} 
              alt={movie.title} 
              className={styles.poster} 
            />
            <h3>{movie.title}</h3>
            <p>{movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchMovie;