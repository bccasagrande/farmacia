import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()

  function ativo(path) {
    return location.pathname === path
      ? 'bg-white/20 px-3 py-1 rounded-md text-white font-semibold'
      : 'px-3 py-1 rounded-md hover:bg-white/10 transition-all duration-200'
  }

  return (
    <div className='w-full text-white flex justify-center py-4 bg-green-700'>
      <div className='container flex justify-between items-center text-lg'>
        <Link to='/' className='text-2xl font-light tracking-widest text-white'>Farmácia</Link>
        <div className='flex gap-2'>
          <Link to='/' className={ativo('/')}>Home</Link>
          <Link to='/categorias' className={ativo('/categorias')}>Categorias</Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar
