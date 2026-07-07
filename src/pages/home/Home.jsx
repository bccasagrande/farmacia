function Home() {
  return (
    <div className='w-full flex justify-center min-h-screen bg-white'>
      <div className='container flex flex-col items-center justify-center py-20 gap-6'>
        <div className='w-16 h-1 bg-green-600 rounded-full'></div>
        <h1 className='text-5xl font-light text-gray-800 text-center tracking-wide'>Farmácia</h1>
        <p className='text-lg text-gray-500 text-center max-w-md'>Gerencie produtos e categorias de forma simples e eficiente.</p>
        <a href='/categorias' className='mt-4 bg-green-700 text-white px-8 py-3 rounded-full text-base hover:bg-green-500 transition-all duration-300'>
          Ver Categorias
        </a>
      </div>
    </div>
  )
}

export default Home
