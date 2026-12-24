import { useEffect, useRef, useState } from 'react'
import { whatsapp, INSTAGRAM, ENDERECO, MAPA } from '../dados.js'

export default function Contato() {
  const [enviado, setEnviado] = useState(false)
  const [erros, setErros] = useState({})
  const temporizador = useRef(null)

  useEffect(() => () => clearTimeout(temporizador.current), [])

  function enviar(e) {
    e.preventDefault()
    const dados = new FormData(e.currentTarget)
    const novosErros = {}

    if (!dados.get('nome')?.trim()) novosErros.nome = 'Informe seu nome.'
    if (!dados.get('telefone')?.trim()) novosErros.telefone = 'Informe seu telefone.'
    if (!dados.get('servico')) novosErros.servico = 'Selecione um serviço.'
    if (!dados.get('data')) novosErros.data = 'Escolha uma data.'

    setErros(novosErros)
    if (Object.keys(novosErros).length) return
    const mensagem = [
      'Olá! Gostaria de agendar um atendimento.',
      `Nome: ${dados.get('nome')}`,
      `Telefone: ${dados.get('telefone')}`,
      `Serviço: ${dados.get('servico')}`,
      `Preferência: ${dados.get('data')}${dados.get('horario') ? ` às ${dados.get('horario')}` : ''}`,
      dados.get('mensagem') ? `Observações: ${dados.get('mensagem')}` : ''
    ].filter(Boolean).join('\n')

    clearTimeout(temporizador.current)
    setEnviado(true)
    temporizador.current = setTimeout(() => setEnviado(false), 15000)
    window.open(whatsapp(mensagem), '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="caixa contato">
      <aside className="contato-info">
        <span className="contato-selo">Agendamento</span>
        <h2>Vamos cuidar de você</h2>
        <p>Escolha o atendimento e deixe sua preferência de data e horário.</p>
        <address>{ENDERECO}</address>
        <ul>
          <li>Telefone: <a href="tel:+5511953493258">(11) 95349-3258</a></li>
          <li>Instagram: <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@imperio_consultorio</a></li>
        </ul>
        <a className="botao borda-contato" href={MAPA} target="_blank" rel="noopener noreferrer">Como chegar</a>
      </aside>

      <form className="form-agendamento" onSubmit={enviar} noValidate>
        <div className="campo-linha">
          <label>
            <span className="campo-titulo">Nome completo <b className="campo-obrigatorio">*</b></span>
            <input name="nome" type="text" placeholder="Seu nome" aria-invalid={Boolean(erros.nome)} onChange={() => setErros((atual) => ({ ...atual, nome: '' }))} />
            {erros.nome && <span className="campo-erro">{erros.nome}</span>}
          </label>
          <label>
            <span className="campo-titulo">Telefone <b className="campo-obrigatorio">*</b></span>
            <input name="telefone" type="tel" placeholder="(11) 99999-9999" aria-invalid={Boolean(erros.telefone)} onChange={() => setErros((atual) => ({ ...atual, telefone: '' }))} />
            {erros.telefone && <span className="campo-erro">{erros.telefone}</span>}
          </label>
        </div>
        <label>
          <span className="campo-titulo">Serviço <b className="campo-obrigatorio">*</b></span>
          <select name="servico" defaultValue="" aria-invalid={Boolean(erros.servico)} onChange={() => setErros((atual) => ({ ...atual, servico: '' }))}>
            <option value="" disabled>Selecione um atendimento</option>
            <option>Fisioterapia da coluna</option>
            <option>Acupuntura</option>
            <option>Estética</option>
          </select>
          {erros.servico && <span className="campo-erro">{erros.servico}</span>}
        </label>
        <div className="campo-linha">
          <label>
            <span className="campo-titulo">Melhor data <b className="campo-obrigatorio">*</b></span>
            <input name="data" type="date" aria-invalid={Boolean(erros.data)} onChange={() => setErros((atual) => ({ ...atual, data: '' }))} />
            {erros.data && <span className="campo-erro">{erros.data}</span>}
          </label>
          <label>
            Melhor horário
            <select name="horario" defaultValue="">
              <option value="">Ainda não sei</option>
              <option>Manhã</option>
              <option>Tarde</option>
              <option>Noite</option>
            </select>
          </label>
        </div>
        <label>
          Observações
          <textarea name="mensagem" rows="3" placeholder="Conte-nos rapidamente como podemos ajudar" />
        </label>
        <button className="botao enviar" type="submit">Solicitar agendamento</button>
        {enviado && <p className="form-sucesso" role="status">Sua solicitação foi preparada. Continue a conversa no WhatsApp.</p>}
      </form>

      <iframe
        className="contato-mapa"
        title="Mapa da Clínica Império em Poá"
        src={`${MAPA}&output=embed`}
        loading="lazy"
      />
    </div>
  )
}
