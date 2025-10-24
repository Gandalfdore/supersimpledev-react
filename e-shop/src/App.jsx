import './App.css'
import { Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { OrdersPage } from './pages/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'
import { PageNotFound } from './pages/PageNotFound'
import axios from 'axios'
import { useEffect, useState } from 'react'

function App() {

  const [cartItemsData, setCartItemsData] = useState([]);

  useEffect(() => {
    axios.get('/api/cart-items?expand=product')
      .then(response => {
          setCartItemsData(response.data);
      })
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage cartItemsData={cartItemsData} setCartItemsData={setCartItemsData} />} />
      <Route path="/checkout" element={<CheckoutPage cartItemsData={cartItemsData} setCartItemsData={setCartItemsData} />} />
      <Route path="/orders" element={<OrdersPage />} />
      <Route path="/tracking" element={<TrackingPage />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}

export default App
