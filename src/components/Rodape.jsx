import { ENDERECO } from '../dados.js'

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="caixa">
        <p>Clínica Império: Estética e Fisioterapia</p>
        <p>{ENDERECO}</p>
        <p>© {new Date().getFullYear()} Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
