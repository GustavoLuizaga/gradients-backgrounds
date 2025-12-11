import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-white mb-4">
          404
        </h1>
        <p className="text-2xl text-gray-300 mb-8">
          Página no encontrada
        </p>
        <Link 
          to="/" 
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors inline-block"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  )
}

export default NotFound
