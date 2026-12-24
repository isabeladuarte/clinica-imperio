import { lazy, Suspense } from 'react'
import Topo from './components/Topo.jsx'
import Capa from './components/Capa.jsx'
import Sob from './components/Sob.jsx'

// Capa e topo carregam na hora; o restante é carregado sob demanda
const Servicos = lazy(() => import('./components/Servicos.jsx'))
const Equipe = lazy(() => import('./components/Equipe.jsx'))
const Contato = lazy(() => import('./components/Contato.jsx'))
const Horarios = lazy(() => import('./components/Horarios.jsx'))
// const Instagram = lazy(() => import('./components/Instagram.jsx'))
const Rodape = lazy(() => import('./components/Rodape.jsx'))

export default function App() {
  return (
    <>
      <Topo />
      <main>
        <Capa />
        <Sob id="servicos"><Servicos /></Sob>
        <Sob id="equipe"><Equipe /></Sob>
        <Sob id="horarios"><Horarios /></Sob>
        {/* <Sob id="instagram"><Instagram /></Sob> */}
        <Sob id="contato"><Contato /></Sob>
      </main>
      <Suspense fallback={null}><Rodape /></Suspense>
    </>
  )
}
