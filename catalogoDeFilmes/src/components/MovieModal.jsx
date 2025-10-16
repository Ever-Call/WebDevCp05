import { Star,X } from "lucide-react"
import PropTypes from "prop-types"

export default function MovieModal({ movie, onClose }) {
  if (!movie) return null

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="md:flex">
            <div className="md:w-1/3 bg-slate-200">
              <img
                src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
                alt={movie.Title}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="md:w-2/3 p-6">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">
                {movie.Title}
              </h2>
              
              {movie.imdbRating !== 'N/A' && (
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-lg font-semibold">{movie.imdbRating}</span>
                  <span className="text-slate-500 text-sm">/ 10</span>
                </div>
              )}
              
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-semibold text-slate-700">Ano:</span>
                  <span className="text-slate-600 ml-2">{movie.Year}</span>
                </div>
                
                {movie.Runtime !== 'N/A' && (
                  <div>
                    <span className="font-semibold text-slate-700">Duração:</span>
                    <span className="text-slate-600 ml-2">{movie.Runtime}</span>
                  </div>
                )}
                
                {movie.Genre !== 'N/A' && (
                  <div>
                    <span className="font-semibold text-slate-700">Gênero:</span>
                    <span className="text-slate-600 ml-2">{movie.Genre}</span>
                  </div>
                )}
                
                {movie.Director !== 'N/A' && (
                  <div>
                    <span className="font-semibold text-slate-700">Diretor:</span>
                    <span className="text-slate-600 ml-2">{movie.Director}</span>
                  </div>
                )}
                
                {movie.Actors !== 'N/A' && (
                  <div>
                    <span className="font-semibold text-slate-700">Elenco:</span>
                    <span className="text-slate-600 ml-2">{movie.Actors}</span>
                  </div>
                )}
                
                {movie.Language !== 'N/A' && (
                  <div>
                    <span className="font-semibold text-slate-700">Idioma:</span>
                    <span className="text-slate-600 ml-2">{movie.Language}</span>
                  </div>
                )}
                
                {movie.Awards !== 'N/A' && (
                  <div>
                    <span className="font-semibold text-slate-700">Prêmios:</span>
                    <span className="text-slate-600 ml-2">{movie.Awards}</span>
                  </div>
                )}
              </div>
              
              {movie.Plot !== 'N/A' && (
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <h3 className="font-semibold text-slate-700 mb-2">Sinopse</h3>
                  <p className="text-slate-600 leading-relaxed">{movie.Plot}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

MovieModal.propTypes = {
  movie: PropTypes.shape({
    Title: PropTypes.string,
    Year: PropTypes.string,
    Poster: PropTypes.string,
    imdbRating: PropTypes.string,
    Runtime: PropTypes.string,
    Genre: PropTypes.string,
    Director: PropTypes.string,
    Actors: PropTypes.string,
    Language: PropTypes.string,
    Awards: PropTypes.string,
    Plot: PropTypes.string
  }),
  onClose: PropTypes.func
}