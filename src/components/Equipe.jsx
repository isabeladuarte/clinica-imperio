import { equipe } from '../dados.js'

export default function Equipe() {
  return (
    <div className="caixa">
      <h2>Nossos profissionais</h2>
      <div className="cards">
        {equipe.map((p) => (
          <figure className="card" key={p.nome}>
            <img src={p.foto} alt={`${p.nome}, ${p.cargo} na Clínica Império em Poá`} loading="lazy" decoding="async" />
            <figcaption>
              <h3>{p.nome}</h3>
              <strong>{p.cargo}</strong>
              <span>{p.area}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
