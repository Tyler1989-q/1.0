import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Loading from './components/Loading'
import Home from './pages/Home'

const Groups = lazy(() => import('./pages/Groups'))
const Predictions = lazy(() => import('./pages/Predictions'))

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/groups" element={<Groups />} />
          <Route path="/predictions" element={<Predictions />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
