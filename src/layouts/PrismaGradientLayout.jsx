import { Outlet } from 'react-router-dom'

function PrismaGradientLayout() {
  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-[#090a15]">
      {/* Gradiente desde arriba hacia el color más oscuro */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          background: 'linear-gradient(180deg, #16202e 0%, #090a15 100%)'
        }}
      ></div>

      {/* Contenido principal */}
      <div className="relative z-10">
        <main className="pt-20 max-w-7xl w-full mx-auto px-4 lg:px-8">
          <h1 className='text-white text-5xl font-bold text-center'>hola mundo </h1>
        </main>
      </div>
    </div>
  )
}

export default PrismaGradientLayout
