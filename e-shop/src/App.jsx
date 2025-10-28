import './App.css'
import { Routes, Route } from 'react-router'
import { HomePage } from './pages/homepage/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { OrdersPage } from './pages/orderspage/OrdersPage'
import { TrackingPage } from './pages/trackingpage/TrackingPage'
import { PageNotFound } from './pages/pagenotfound/PageNotFound'
import axios from 'axios'
import { useEffect, useState } from 'react'

function App() {

  const [cartItemsData, setCartItemsData] = useState([]);

  const loadCartItemsData = async () => {
    const response = await axios.get('/api/cart-items?expand=product')
    setCartItemsData(response.data);
  }

  useEffect(() => {
    loadCartItemsData();
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage cartItemsData={cartItemsData} loadCartItemsData={loadCartItemsData} />} />
      <Route path="/checkout" element={<CheckoutPage cartItemsData={cartItemsData} loadCartItemsData={loadCartItemsData} />} />
      <Route path="/orders" element={<OrdersPage cartItemsData={cartItemsData} />} />
      <Route path="/tracking/:orderId/:productId" element={<TrackingPage cartItemsData={cartItemsData} />} />
      <Route path="*" element={<PageNotFound cartItemsData={cartItemsData} />} />
    </Routes>
  )
}

export default App
