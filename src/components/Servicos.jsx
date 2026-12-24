import { servicos } from '../dados.js'

export default function Servicos() {
  return (
    <div className="caixa">
      <h2>Como podemos cuidar de você</h2>
      <div className="lista">
        {servicos.map((s) => (
          <article className="servico" key={s.nome}>
            <h3>{s.nome}</h3>
            <p>{s.texto}</p>
            <a href="#contato">Agendar este atendimento</a>
          </article>
        ))}
      </div>
    </div>
  )
}
