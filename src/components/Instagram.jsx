import { useEffect, useRef, useState } from 'react'
import { INSTAGRAM } from '../dados.js'

const BEHOLD_ID = 'COLE_O_ID_AQUI'

export default function Instagram() {
  const secaoRef = useRef(null)
  const [carregar, setCarregar] = useState(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setCarregar(true)
      return
    }

    const observador = new IntersectionObserver(([item]) => {
      if (item.isIntersecting) {
        setCarregar(true)
        observador.disconnect()
      }
    }, { rootMargin: '300px' })

    observador.observe(secaoRef.current)
    return () => observador.disconnect()
  }, [])

  useEffect(() => {
    if (!carregar || BEHOLD_ID === 'COLE_O_ID_AQUI') return
    if (document.querySelector('script[data-behold-widget]')) return

    const script = document.createElement('script')
    script.src = 'https://w.behold.so/widget.js'
    script.type = 'module'
    script.dataset.beholdWidget = 'true'
    document.body.appendChild(script)
  }, [carregar])

  return (
    <div className="caixa instagram" ref={secaoRef}>
      <div className="instagram-cabecalho">
        <div>
          <span className="instagram-selo">Conteúdo novo</span>
          <h2>No nosso Instagram</h2>
        </div>
        <p>Acompanhe cuidados, dicas e novidades do nosso consultório.</p>
      </div>

      <div className="instagram-feed">
        {carregar && BEHOLD_ID !== 'COLE_O_ID_AQUI' ? (
          <behold-widget feed-id={BEHOLD_ID} />
        ) : (
          <div className="instagram-fallback" aria-label="Publicações do Instagram">
            <span>Publicações recentes</span>
            <p>Veja os conteúdos mais novos direto no nosso perfil.</p>
          </div>
        )}
      </div>

      <a className="instagram-botao" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
        Seguir no Instagram
      </a>
    </div>
  )
}
