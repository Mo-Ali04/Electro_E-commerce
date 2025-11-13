import React from 'react'
import Header from './components/Header'
import Navigation from './components/Navigation'
import CategoryShop from './components/CategoryShop'
import NewProducts from './components/NewProducts'
import HotDeal from './components/HotDeal'
import TopSelling from './components/TopSelling'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Navigation />
      <CategoryShop />
      <NewProducts />
      <HotDeal />
      <TopSelling />
      <Newsletter />
      <Footer />
    </div>
  )
}

export default App
