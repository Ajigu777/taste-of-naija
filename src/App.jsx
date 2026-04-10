import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import CollectionsSection from './components/CollectionsSection'
import PromotionSection from './components/PromotionSection'
import Footer from './components/Footer'
import OrdersPage from './pages/OrdersPage'
import FavoritesPage from './pages/FavoritesPage'
import TrackingPage from './pages/TrackingPage'

const PAGE_DISCOVER = 'discover'
const PAGE_ORDERS = 'orders'
const PAGE_FAVORITES = 'favorites'
const PAGE_TRACKING = 'tracking'

function App() {
  const [currentPage, setCurrentPage] = useState(PAGE_DISCOVER)

  const renderPage = () => {
    if (currentPage === PAGE_ORDERS) {
      return <OrdersPage onPageChange={setCurrentPage} />
    }

    if (currentPage === PAGE_FAVORITES) {
      return <FavoritesPage />
    }

    if (currentPage === PAGE_TRACKING) {
      return <TrackingPage onPageChange={setCurrentPage} />
    }

    return (
      <>
        <HeroSection />
        <CollectionsSection />
        <PromotionSection />
      </>
    )
  }

  return (
    <div className="min-h-screen bg-[#fbf7f2]">
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="pt-20">
        {renderPage()}
      </main>
      <Footer />
    </div>
  )
}

export default App
