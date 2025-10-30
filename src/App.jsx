import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Navbar from './components/Navbar/Navbar.jsx'
import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer.jsx'
import ItemListContainer from './components/ItemListContainer/ItemListContainer.jsx'
import { CartProvider } from './context/CartContext.jsx';

function App() {

  return (
    <>
      <CartProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path='/' element={<ItemListContainer greeting={'¡Bienvenido a SeoulTech!'} />} />
            <Route path='/category/:categoryId' element={<ItemListContainer />} />
            <Route path='/detail/:id' element={<ItemDetailContainer />} />
            <Route path='*' element={<h1>404 - Página no encontrada</h1>} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </>
  )
}

export default App
