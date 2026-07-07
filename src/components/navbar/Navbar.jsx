import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='w-full bg-green-800 text-white flex justify-center py-4'>
      <div className='container flex justify-between items-center text-lg'>
        <Link to='/' className='text-2xl font-bold'>Farmácia</Link>
        <div className='flex gap-4'>
          <Link to='/' className='hover:underline'>Home</Link>
          <Link to='/categorias' className='hover:underline'>Categorias</Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar
