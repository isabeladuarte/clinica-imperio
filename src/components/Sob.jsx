import { Suspense, useEffect, useRef, useState } from 'react'

// Só carrega o conteúdo quando a seção está perto de aparecer na tela
export default function Sob({ id, children }) {
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(!('IntersectionObserver' in window))

  useEffect(() => {
    if (visivel) return
    const obs = new IntersectionObserver(
      ([item]) => item.isIntersecting && setVisivel(true),
      { rootMargin: '300px' }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [visivel])

  return (
    <section id={id} ref={ref} className="secao">
      {visivel && <Suspense fallback={<p className="carregando">Carregando...</p>}>{children}</Suspense>}
    </section>
  )
}
