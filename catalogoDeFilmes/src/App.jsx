import { useState, useEffect } from 'react'

import LoadingSpinner from './components/LoadingSpinner'
import EmptyState from './components/EmptyState'
import Header from './components/Header'
import MovieGrid from './components/MovieGrid'
import MovieModal from './components/MovieModal'

function App() {
  const [query, setQuery] = useState('')
  const [saveMovies, setSaveMovies] = useState([])
  const [selectedMovieId, setSelectedMovieId] = useState(null)
  const [viewMode, setViewMode] = useState('home')

  const apiKey = 'c7bc79d7'
  const randomWords = ["batman", "love", "war", "star", "man", "cat", "dark", "king", "world", "game"]

  const getRandomWord = () => randomWords[Math.floor(Math.random() * randomWords.length)]

  function useMovies(query) {
    const [listMovies, setListMovies] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
      const searchTerm = query || getRandomWord()
      setLoading(true)
      
      fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${searchTerm}`)
        .then(res => res.json())
        .then(data => {
          if (data.Response === 'True') {
            setListMovies(data.Search)
          } else {
            setListMovies([])
          }
          setLoading(false)
        })
    }, [query])

    return { listMovies, loading }
  }

  function useMovieDetails(movieId) {
    const [movieDetails, setMovieDetails] = useState(null)

    useEffect(() => {
      if (!movieId) {
        setMovieDetails(null)
        return
      }
      fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${movieId}`)
        .then(res => res.json())
        .then(data => {
          if (data.Response === 'True') {
            setMovieDetails(data)
          }
        })
    }, [movieId])
    return movieDetails
  }

  function useMovies(query) {
    const [listMovies, setListMovies] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
      const searchTerm = query || getRandomWord()
      setLoading(true)
      
      fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${searchTerm}`)
        .then(res => res.json())
        .then(data => {
          if (data.Response === 'True') {
            setListMovies(data.Search)
          } else {
            setListMovies([])
          }
          setLoading(false)
        })
        .catch(() => {
          setListMovies([])
          setLoading(false)
        })
    }, [query])

    return { listMovies, loading }
  }

  function useMovieDetails(movieId) {
    const [movieDetails, setMovieDetails] = useState(null)

    useEffect(() => {
      if (!movieId) {
        setMovieDetails(null)
        return
      }

      fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${movieId}`)
        .then(res => res.json())
        .then(data => {
          if (data.Response === 'True') {
            setMovieDetails(data)
          }
        })
    }, [movieId])

    return movieDetails
  }


  const { listMovies, loading } = useMovies(query)
  const movieSelected = useMovieDetails(selectedMovieId)

  const handleSearch = (searchTerm) => {
    setQuery(searchTerm)
    setViewMode('home')
  }

  const handleShowDetails = (id) => {
    setSelectedMovieId(id)
  }

  const handleCloseModal = () => {
    setSelectedMovieId(null)
  }

  const handleToggleSave = (movie) => {
    if (saveMovies.some(m => m.imdbID === movie.imdbID)) {
      setSaveMovies(prev => prev.filter(m => m.imdbID !== movie.imdbID))
    } else {
      setSaveMovies([...saveMovies, movie])
    }
  }

  const handleViewChange = (mode) => {
    setViewMode(mode)
    if (mode === 'home') {
      setQuery('')
    }
  }

  const displayMovies = viewMode === 'saved' ? saveMovies : listMovies

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header
        viewMode={viewMode}
        onViewChange={handleViewChange}
        savedCount={saveMovies.length}
        onSearch={handleSearch}
      />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {loading ? (
          <LoadingSpinner />
        ) : displayMovies.length === 0 ? (
          <EmptyState
            message={viewMode === 'saved' ? 'Nenhum filme salvo ainda' : 'Nenhum filme encontrado'}
          />
        ) : (
          <MovieGrid
            movies={displayMovies}
            savedMovies={saveMovies}
            onToggleSave={handleToggleSave}
            onShowDetails={handleShowDetails}
          />
        )}
      </main>

      <MovieModal
        movie={movieSelected}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default App