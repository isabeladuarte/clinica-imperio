export default function Topo() {
  return (
    <header className="topo">
      <div className="caixa linha">
        <a href="#inicio" className="marca">
          <img src="./img/logo.jpeg" alt="Logo da Clínica Império" width="56" height="56" />
          <span>Clínica Império</span>
        </a>
        <nav className="menu">
          <a href="#servicos">Serviços</a>
          <a href="#equipe">Equipe</a>
          <a href="#horarios">Horários</a>
          {/* <a href="#instagram">Instagram</a> */}
          <a href="#contato">Contato</a>
        </nav>
        <a className="botao" href="#contato">Agendar</a>
      </div>
    </header>
  )
}
