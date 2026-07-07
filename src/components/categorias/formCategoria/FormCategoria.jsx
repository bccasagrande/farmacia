import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { listar, cadastrar, atualizar } from '../../../service/Service'

function FormCategoria() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [categoria, setCategoria] = useState({ nome: '', descricao: '' })

  async function buscarPorId(id) {
    try {
      await listar(`/categorias/${id}`, setCategoria)
    } catch (erro) {
      alert('Erro ao buscar categoria!')
    }
  }

  useEffect(() => {
    if (id) buscarPorId(id)
  }, [id])

  function atualizarEstado(e) {
    setCategoria({ ...categoria, [e.target.name]: e.target.value })
  }

  async function salvarCategoria(e) {
    e.preventDefault()
    try {
      if (id) {
        await atualizar('/categorias', categoria, setCategoria)
        alert('Categoria atualizada com sucesso!')
      } else {
        await cadastrar('/categorias', categoria, setCategoria)
        alert('Categoria cadastrada com sucesso!')
      }
      navigate('/categorias')
    } catch (erro) {
      alert('Erro ao salvar categoria!')
    }
  }

  return (
    <div className='w-full flex justify-center min-h-screen py-8' style={{background: 'linear-gradient(180deg, #e8f5e9, #ffffff)'}}>
      <div className='bg-white p-8 rounded-2xl shadow-lg w-full max-w-md flex flex-col gap-4 h-fit mt-8'>
        <div className='text-center'>
          <span className='text-4xl'>💊</span>
          <h2 className='text-3xl font-bold text-green-900 mt-2'>
            {id ? 'Editar Categoria' : 'Nova Categoria'}
          </h2>
        </div>
        <input
          type='text'
          name='nome'
          placeholder='Nome da categoria'
          value={categoria.nome}
          onChange={atualizarEstado}
          className='border border-green-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500'
        />
        <input
          type='text'
          name='descricao'
          placeholder='Descrição da categoria'
          value={categoria.descricao}
          onChange={atualizarEstado}
          className='border border-green-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500'
        />
        <button
          onClick={salvarCategoria}
          className='bg-green-800 text-white py-3 rounded-xl hover:bg-green-600 transition-all duration-200 font-semibold shadow-md'
        >
          {id ? '✏️ Atualizar' : '➕ Cadastrar'}
        </button>
        <button
          onClick={() => navigate('/categorias')}
          className='text-green-700 hover:underline text-sm text-center'
        >
          Voltar
        </button>
      </div>
    </div>
  )
}

export default FormCategoria
