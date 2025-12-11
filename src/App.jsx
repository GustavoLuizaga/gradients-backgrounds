import { Routes, Route } from 'react-router-dom'
import DarkBlueWithDotsLayout from './layouts/DarkBlueWithDotsLayout'
import ReadingBookLayout from './layouts/GradientBlueLayout'
import PrismaGradientLayout from './layouts/PrismaGradientLayout'
import NotFound from './pages/NotFound'

function App() {

  return (
    <Routes>
      
      <Route path="/prisma" element={<PrismaGradientLayout />}>
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/gradient-blue" element={<ReadingBookLayout />}>
      </Route>

      <Route path="/dark-blue-dots" element={<DarkBlueWithDotsLayout />}>
      </Route>
      
    </Routes>
  )
}

export default App
