import { memo } from 'react'
import MainRouter from './routes'
import PortfolioBackground from './components/scrollAnimation'

const App = () => {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <PortfolioBackground />
      <MainRouter />
    </div>
  )
}

export default memo(App)