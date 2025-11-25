import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Navbar from './components/Navbar/Navbar.jsx'
import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer.jsx'
import ItemListContainer from './components/ItemListContainer/ItemListContainer.jsx'
import { CartProvider } from './context/CartContext.jsx';
import Cart from "./components/Cart/Cart";
import Checkout from "./components/Checkout/Checkout.jsx";

function App() {

  return (
    <>
      <CartProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path='/' element={<ItemListContainer greeting={'¡Bienvenido a SeoulTech!'} />} />
            <Route path='/category/:category' element={<ItemListContainer />} />
            <Route path='/detail/:id' element={<ItemDetailContainer />} />
            <Route path='*' element={<h1>404 - Página no encontrada</h1>} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </>
  )
}

export default App
