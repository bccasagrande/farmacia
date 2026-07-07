import { useEffect, useState } from 'react'
import api from '../../../service/Service'
import CardCategoria from '../cardCategoria/CardCategoria'
import { Link } from 'react-router-dom'

function ListarCategorias() {
  const [categorias, setCategorias] = useState([])

  async function buscarCategorias() {
    try {
      const resposta = await api.get('/categorias')
      setCategorias(resposta.data)
    } catch (erro) {
      alert('Erro ao buscar categorias!')
    }
  }

  useEffect(() => {
    buscarCategorias()
  }, [])

  return (
    <div className='w-full flex justify-center min-h-screen py-8' style={{background: 'linear-gradient(180deg, #e8f5e9, #ffffff)'}}>
      <div className='container flex flex-col gap-6'>
        <div className='flex justify-between items-center'>
          <h1 className='text-4xl font-bold text-green-900'>💊 Categorias</h1>
          <Link to='/cadastrarCategoria'
            className='bg-green-800 text-white px-5 py-2 rounded-full hover:bg-green-600 transition-all duration-200 shadow-md'>
            + Nova Categoria
          </Link>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          {categorias.map(categoria => (
            <CardCategoria key={categoria.id} categoria={categoria} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ListarCategorias
