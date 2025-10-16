import PropTypes from "prop-types"
import MovieCard from "./MovieCard"

export default function MovieGrid({ movies, savedMovies, onToggleSave, onShowDetails }) {
  const isSaved = (id) => savedMovies.some(m => m.imdbID === id)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {movies.map(movie => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          isSaved={isSaved(movie.imdbID)}
          onToggleSave={onToggleSave}
          onShowDetails={onShowDetails}
        />
      ))}
    </div>
  )
}

MovieGrid.propTypes = {
  movies: PropTypes.arrayOf(
    PropTypes.shape({
      imdbID: PropTypes.string,
      Title: PropTypes.string,
      Year: PropTypes.string,
      Type: PropTypes.string,
      Poster: PropTypes.string
    })
  ),
  savedMovies: PropTypes.array,
  onToggleSave: PropTypes.func,
  onShowDetails: PropTypes.func
}