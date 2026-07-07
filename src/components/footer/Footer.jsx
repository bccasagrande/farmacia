function Footer() {
  return (
    <div className='w-full text-white flex justify-center py-6' style={{background: 'linear-gradient(90deg, #134e1a, #1a6b24, #134e1a)'}}>
      <div className='container flex flex-col items-center gap-2'>
        <p className='text-xl font-bold text-green-200 tracking-widest'>🏥 Farmácia</p>
        <p className='text-gray-300 text-sm'>Sua saúde em boas mãos</p>
        <p className='text-gray-400 text-xs'>© 2026 Todos os direitos reservados</p>
      </div>
    </div>
  )
}

export default Footer
