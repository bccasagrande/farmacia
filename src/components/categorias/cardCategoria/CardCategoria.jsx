import { Link } from 'react-router-dom'

function CardCategoria({ categoria }) {
  return (
    <div className='border border-green-300 rounded-lg p-4 flex flex-col gap-2'>
      <h3 className='text-lg font-bold text-green-900'>{categoria.nome}</h3>
      <p className='text-gray-600'>{categoria.descricao}</p>
      <div className='flex gap-2'>
        <Link to={`/editarCategoria/${categoria.id}`}
          className='bg-green-500 text-white px-3 py-1 rounded hover:bg-green-700'>
          Editar
        </Link>
        <Link to={`/deletarCategoria/${categoria.id}`}
          className='bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700'>
          Deletar
        </Link>
      </div>
    </div>
  )
}

export default CardCategoria
