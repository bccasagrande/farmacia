function Home() {
  return (
    <div className='w-full flex justify-center min-h-screen' style={{background: 'linear-gradient(180deg, #e8f5e9, #ffffff)'}}>
      <div className='container flex flex-col items-center py-20 gap-6'>
        <div className='text-7xl'>🏥</div>
        <h1 className='text-5xl font-bold text-green-900 text-center'>Bem-vindo à Farmácia!</h1>
        <p className='text-xl text-green-700 text-center max-w-lg'>Sua saúde é nossa prioridade. Encontre os melhores produtos e categorias para o seu bem-estar.</p>
        <a href='/categorias' className='bg-green-800 text-white px-8 py-3 rounded-full text-lg hover:bg-green-600 transition-all duration-200 shadow-lg'>
          Ver Categorias
        </a>
      </div>
    </div>
  )
}

export default Home
