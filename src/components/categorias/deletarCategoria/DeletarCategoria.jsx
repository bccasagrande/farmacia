import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../../../service/Service'

function DeletarCategoria() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [categoria, setCategoria] = useState({ nome: '' })

  async function buscarPorId(id) {
    try {
      const resposta = await api.get(`/categorias/${id}`)
      setCategoria(resposta.data)
    } catch (erro) {
      alert('Erro ao buscar categoria!')
    }
  }

  useEffect(() => {
    buscarPorId(id)
  }, [id])

  async function deletarCategoria() {
    try {
      await api.delete(`/categorias/${id}`)
      alert('Categoria deletada com sucesso!')
      navigate('/categorias')
    } catch (erro) {
      alert('Erro ao deletar categoria!')
    }
  }

  return (
    <div className='w-full flex justify-center min-h-screen bg-green-100 py-8'>
      <div className='bg-white p-8 rounded-lg shadow-md w-full max-w-md flex flex-col gap-4 items-center'>
        <h2 className='text-3xl font-bold text-red-600 text-center'>Deletar Categoria</h2>
        <p className='text-gray-600 text-center'>Tem certeza que deseja deletar:</p>
        <p className='text-xl font-bold text-green-900'>{categoria.nome}</p>
        <div className='flex gap-4'>
          <button
            onClick={() => navigate('/categorias')}
            className='bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-600'
          >
            Cancelar
          </button>
          <button
            onClick={deletarCategoria}
            className='bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-700'
          >
            Deletar
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeletarCategoria
