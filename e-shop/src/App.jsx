import './App.css'
import { Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage'

function App() {

  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="/checkout" element={<div>Checkout</div>} />
      <Route path="/orders" element={<div>Orders</div>} />
      <Route path="/tracking" element={<div>Tracking</div>} />
    </Routes>
  )
}

export default App
