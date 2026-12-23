import { useState } from 'react'
import './App.css'

import Home from './components/Home'
import Items from './components/Items'
import About from './components/About'
import Contacts from './components/Contacts'
import ProductDetails from './components/ProductDetails'
import Cart from './components/Cart'

import { ToastContainer, toast } from 'react-toastify';
import { BrowserRouter, Routes, Route, Link} from "react-router-dom"
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  const [count, setCount] = useState(0)
  const [cart, setCart] = useState([]);

  return (
    <>
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
      <div className="box">
        <BrowserRouter>
          <header>
            <div className="ad"></div>
            <nav>
              <div className="nav_left">
                <Link className="mainpage" to="/">SHOP.CO</Link>
              </div>
              <div className="nav_main">
                <Link to="/">Головна</Link>
                <Link to="/items">Товари</Link>
                <Link to="/about">Про нас</Link>
                <Link to="/contacts">Контакти</Link>
              </div>
              <div className="nav_right">
                <img src="https://img.icons8.ru/?size=100&id=7695&format=png" alt="" />
                <Link to="/cart">
                  <img src="https://img.icons8.ru/?size=60&id=61765&format=png" alt="" />
                  <p className="cart-quant">{getCartSize()}</p>
                </Link>
              </div>
            </nav>
          </header>


          <div className="main">
            <Routes>
              <Route path="/product/:id" element={<ProductDetails cart={cart} addToCart={toggleProduct} />} />
              <Route path="/" element={<Home/>} />
              <Route path="/items" element={<Items/>} />
              <Route path="/about" element={<About/>} />
              <Route path="/contacts" element={<Contacts/>} />
              <Route path="/cart" element={<Cart cart={cart} increaseQuantity={increaseQuantity} decreaseQuantity={decreaseQuantity} removeFromCart={removeFromCart}/>} />
            </Routes>
          </div>
        </BrowserRouter>
      </div>
    </>
  )

  function toggleProduct(product) {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      removeFromCart(product.id);
    } else {
      addToCart(product);
    }
  }

  function addToCart(product) {
    toast.success('🦄 Wow so easy!', {
      position: "bottom-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    const existingProduct = cart.find(
      item => item.id === product.id
    );
    if (existingProduct) {
      // Якщо товар уже є — збільшуємо кількість
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));

    } else {
      // Якщо товару ще немає — додаємо його
      setCart([
        ...cart,
        { id: product.id, quantity: 1 }
      ]);
    }
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(item => item.id !== id));
  }

  function increaseQuantity(id) {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  }

  function decreaseQuantity(id) {
    setCart(cart.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  }

  function getCartSize(){
      let size = 0;
      cart.map(el => {
          size += el.quantity
      })
      return size;
  }
}