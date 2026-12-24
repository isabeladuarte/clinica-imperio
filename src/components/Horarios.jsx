export default function Horarios() {
  const diaAtual = new Date().getDay()
  const horarios = [
    { dia: 'segunda-feira', horario: '08:00 - 20:00', numero: 1 },
    { dia: 'terça-feira', horario: '08:00 - 20:00', numero: 2 },
    { dia: 'quarta-feira', horario: '08:00 - 20:00', numero: 3 },
    { dia: 'quinta-feira', horario: '08:00 - 20:00', numero: 4 },
    { dia: 'sexta-feira', horario: '08:00 - 20:00', numero: 5 },
    { dia: 'sábado', horario: '10:00 - 17:00', numero: 6 },
    { dia: 'domingo', horario: 'Fechado', numero: 0 }
  ]

  return (
    <div className="caixa horarios">
      <div className="horarios-cabecalho">
        <div>
          <span className="horarios-selo">Agora</span>
          <h2>Horário de funcionamento</h2>
        </div>
        <p>Agende um atendimento pelo horário que for melhor para você.</p>
      </div>

      <ul className="lista-horarios" aria-label="Horários de funcionamento">
        {horarios.map(({ dia, horario, numero }) => {
          const hoje = diaAtual === numero
          return (
            <li key={dia} className={hoje ? 'horario-hoje' : ''}>
              <span className="dia">
                {hoje && <i aria-hidden="true" />}
                {dia}
              </span>
              <strong className={horario === 'Fechado' ? 'fechado' : ''}>{horario}</strong>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
