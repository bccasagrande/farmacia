import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()

  function ativo(path) {
    return location.pathname === path
      ? 'bg-white/20 px-3 py-1 rounded-md text-green-200 font-semibold'
      : 'px-3 py-1 rounded-md hover:bg-white/10 hover:text-green-200 transition-all duration-200'
  }

  return (
    <div className='w-full text-white flex justify-center py-4' style={{background: 'linear-gradient(90deg, #134e1a, #1a6b24, #134e1a)'}}>
      <div className='container flex justify-between items-center text-lg'>
        <Link to='/' className='text-2xl font-bold tracking-widest text-green-200'>🏥 Farmácia</Link>
        <div className='flex gap-2'>
          <Link to='/' className={ativo('/')}>Home</Link>
          <Link to='/categorias' className={ativo('/categorias')}>Categorias</Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar
