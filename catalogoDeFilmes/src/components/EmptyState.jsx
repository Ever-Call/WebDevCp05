import { Film } from "lucide-react"
import PropTypes from "prop-types"

export default function EmptyState({ message }) {
  return (
    <div className="text-center py-16">
      <Film className="w-16 h-16 mx-auto text-slate-300 mb-4" />
      <p className="text-slate-500 text-lg">{message}</p>
    </div>
  )
}

EmptyState.propTypes = {
  message: PropTypes.string
}