import { INSTAGRAM } from '../dados.js'

export default function Capa() {
  return (
    <section id="inicio" className="capa">
      <div className="caixa grade">
        <div className="texto">
          <h1>Fisioterapia, acupuntura e estética em Poá</h1>
          <p>Na Clínica Império você é atendido por profissionais de cada área, no centro de Poá - SP.</p>
          <div className="botoes">
            <a className="botao claro" href="#contato">Agendar atendimento</a>
            <a className="botao borda" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Ver o Instagram</a>
          </div>
        </div>
        <img className="selo" src="./img/logo.jpeg" alt="Império Estética e Fisioterapia" width="300" height="300" />
      </div>
    </section>
  )
}
