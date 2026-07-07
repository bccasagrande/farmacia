import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../../../service/Service'

function FormCategoria() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [categoria, setCategoria] = useState({
    nome: '',
    descricao: ''
  })

  async function buscarPorId(id) {
    try {
      const resposta = await api.get(`/categorias/${id}`)
      setCategoria(resposta.data)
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
        await api.put('/categorias', categoria)
        alert('Categoria atualizada com sucesso!')
      } else {
        await api.post('/categorias', categoria)
        alert('Categoria cadastrada com sucesso!')
      }
      navigate('/categorias')
    } catch (erro) {
      alert('Erro ao salvar categoria!')
    }
  }

  return (
    <div className='w-full flex justify-center min-h-screen bg-green-100 py-8'>
      <div className='bg-white p-8 rounded-lg shadow-md w-full max-w-md flex flex-col gap-4'>
        <h2 className='text-3xl font-bold text-green-900 text-center'>
          {id ? 'Editar Categoria' : 'Nova Categoria'}
        </h2>
        <input
          type='text'
          name='nome'
          placeholder='Nome da categoria'
          value={categoria.nome}
          onChange={atualizarEstado}
          className='border border-green-300 rounded-lg p-2 w-full'
        />
        <input
          type='text'
          name='descricao'
          placeholder='Descrição da categoria'
          value={categoria.descricao}
          onChange={atualizarEstado}
          className='border border-green-300 rounded-lg p-2 w-full'
        />
        <button
          onClick={salvarCategoria}
          className='bg-green-800 text-white py-2 rounded-lg hover:bg-green-600'
        >
          {id ? 'Atualizar' : 'Cadastrar'}
        </button>
      </div>
    </div>
  )
}

export default FormCategoria
