import { Link } from 'react-router-dom'

function CardCategoria({ categoria }) {
  return (
    <div className='bg-white border border-green-200 rounded-xl p-5 flex flex-col gap-3 shadow-md hover:shadow-lg transition-shadow duration-200'>
      <div className='flex items-center gap-2'>
        <span className='text-2xl'>💊</span>
        <h3 className='text-lg font-bold text-green-900'>{categoria.nome}</h3>
      </div>
      <p className='text-gray-500 text-sm'>{categoria.descricao}</p>
      <div className='flex gap-2 mt-2'>
        <Link to={`/editarCategoria/${categoria.id}`}
          className='flex-1 text-center bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-800 transition-colors duration-200 text-sm'>
          ✏️ Editar
        </Link>
        <Link to={`/deletarCategoria/${categoria.id}`}
          className='flex-1 text-center bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition-colors duration-200 text-sm'>
          🗑️ Deletar
        </Link>
      </div>
    </div>
  )
}

export default CardCategoria
