import { Outlet } from 'react-router-dom'

function ReadingBookLayout() {
  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-[#151934]">
      <div 
        className="absolute top-0 left-0 w-full h-[40vh]"
        style={{
          background: 'linear-gradient(to top, transparent 0%, rgba(30, 27, 75, 0.05) 100%)'
        }}
      ></div>

      {/* Contenido principal */}
      <div className="relative z-10">
        <main className="pt-20 max-w-7xl w-full mx-auto px-4 lg:px-8">
          <h1 className='text-white text-5xl font-bold text-center'>hola mundo </h1>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default ReadingBookLayout
