import { Bookmark, BookmarkCheck, Calendar } from "lucide-react"
import PropTypes from "prop-types"

export default function MovieCard({ movie, isSaved, onToggleSave, onShowDetails }) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden group">
      <div className="relative overflow-hidden bg-slate-200 aspect-[2/3]">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
          alt={movie.Title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={() => onToggleSave(movie)}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          {isSaved ? (
            <BookmarkCheck className="w-5 h-5 text-slate-800" />
          ) : (
            <Bookmark className="w-5 h-5 text-slate-600" />
          )}
        </button>
      </div>
      
      <div className="p-4">
        <h2 className="font-semibold text-lg text-slate-800 mb-2 line-clamp-2">
          {movie.Title}
        </h2>
        
        <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {movie.Year}
          </div>
          <div className="px-2 py-1 bg-slate-100 rounded text-xs font-medium uppercase">
            {movie.Type}
          </div>
        </div>
        
        <button
          onClick={() => onShowDetails(movie.imdbID)}
          className="w-full py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors font-medium text-sm"
        >
          Ver Detalhes
        </button>
      </div>
    </div>
  )
}

MovieCard.propTypes = {
  movie: PropTypes.object,
  isSaved: PropTypes.bool,
  onToggleSave: PropTypes.func,
  onShowDetails: PropTypes.func
}