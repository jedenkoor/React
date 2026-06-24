import './styles.css'

import { Header } from './ui/Header/Header.tsx'
import { RestaurantsPage } from './pages/RestaurantsPage.tsx'
import { Footer } from './ui/Footer/Footer.tsx'

import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './api/queryClient';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <RestaurantsPage />
      <Footer />
    </QueryClientProvider>
  )
}

export default App
