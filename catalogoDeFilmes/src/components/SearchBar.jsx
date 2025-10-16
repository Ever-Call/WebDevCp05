import { Search } from "lucide-react"
import PropTypes from "prop-types"
import { useState } from "react"

export default function SearchBar({ onSearch }) {
  const [search, setSearch] = useState('')

  const handleSearch = () => {
    if (search.trim()) {
      onSearch(search)
      setSearch('')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <div className="flex gap-2">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar filmes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
        />
      </div>
      <button
        onClick={handleSearch}
        className="px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors font-medium"
      >
        Buscar
      </button>
    </div>
  )
}

SearchBar.propTypes = {
  onSearch: PropTypes.func
}