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
    <div className='w-full flex justify-center min-h-screen py-8' style={{background: 'linear-gradient(180deg, #e8f5e9, #ffffff)'}}>
      <div className='bg-white p-8 rounded-2xl shadow-lg w-full max-w-md flex flex-col gap-4 items-center h-fit mt-8'>
        <span className='text-5xl'>⚠️</span>
        <h2 className='text-3xl font-bold text-red-600 text-center'>Deletar Categoria</h2>
        <p className='text-gray-500 text-center'>Tem certeza que deseja deletar:</p>
        <p className='text-xl font-bold text-green-900 bg-green-50 px-4 py-2 rounded-lg'>{categoria.nome}</p>
        <div className='flex gap-4 w-full mt-2'>
          <button
            onClick={() => navigate('/categorias')}
            className='flex-1 bg-gray-200 text-gray-700 px-6 py-2 rounded-xl hover:bg-gray-300 transition-all duration-200'
          >
            Cancelar
          </button>
          <button
            onClick={deletarCategoria}
            className='flex-1 bg-red-500 text-white px-6 py-2 rounded-xl hover:bg-red-700 transition-all duration-200'
          >
            🗑️ Deletar
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeletarCategoria
