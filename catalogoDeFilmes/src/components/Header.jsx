import { Bookmark, Film, Home } from "lucide-react"
import PropTypes from "prop-types"
import SearchBar from "./SearchBar"

export default function Header({ viewMode, onViewChange, savedCount, onSearch }) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
            <Film className="w-8 h-8" />
            Cine
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => onViewChange('home')}
              className={`flex items-center gap-2 px-2 py-2 rounded-lg transition-all ${
                viewMode === 'home' 
                  ? 'bg-slate-800 text-white' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Home className="w-3 h-3" />
              Início
            </button>
            <button
              onClick={() => onViewChange('saved')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                viewMode === 'saved' 
                  ? 'bg-slate-800 text-white' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              Salvos ({savedCount})
            </button>
          </div>
        </div>
        
        {viewMode === 'home' && <SearchBar onSearch={onSearch} />}
      </div>
    </header>
  )
}

Header.propTypes = {
  viewMode: PropTypes.oneOf(['home', 'saved']),
  onViewChange: PropTypes.func,
  savedCount: PropTypes.number,
  onSearch: PropTypes.func
}