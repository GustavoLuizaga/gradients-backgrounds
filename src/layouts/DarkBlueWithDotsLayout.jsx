import { Outlet } from 'react-router-dom'

function DarkBlueWithDotsLayout() {
  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-[#020617]">
      {/* Primera capa de gradiente radial */}
      <div
        className="absolute top-0 left-0 w-full h-screen z-1"
        style={{
          background: 'radial-gradient(100% 139% at 99% 25%, rgba(219,219,255,0.22) 0%, rgba(110,108,108,0.03) 50%, rgba(60,60,60,0) 100%)'
        }}
      ></div>

      {/* Patrón de puntos */}
      <div
        className="absolute inset-0 w-full h-full z-2"
        style={{
          backgroundImage: 'radial-gradient(rgba(120,120,153,0.14) 1px, transparent 1px)',
          backgroundSize: '16px 16px'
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

export default DarkBlueWithDotsLayout
