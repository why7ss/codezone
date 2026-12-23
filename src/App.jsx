import { useEffect, useState } from 'react'
import './App.css'

import Home from './components/Home'
import Items from './components/Items'
import About from './components/About'
import Contacts from './components/Contacts'
import ProductDetails from './components/ProductDetails'
import Cart from './components/Cart'
import Checkout from './components/Checkout'

import { ToastContainer, toast, Bounce } from 'react-toastify';
import { BrowserRouter, Routes, Route, Link} from "react-router-dom"
import Swal from 'sweetalert2';

export default function App() {
  const [count, setCount] = useState(0)
  const [cart, setCart] = useState([]);
  const promocodes = ["NEW26"];
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="preloader" role="status" aria-label="Завантаження SHOP.CO">
        <div className="intro-top" aria-hidden="true">
          <span>SHOP.CO®</span>
          <i />
        </div>
        <div className="intro-art" aria-hidden="true">
          <svg viewBox="0 0 900 480" className="intro-orbit">
            <defs>
              <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="0.2">
                <stop stopColor="#666872" />
                <stop offset=".08" stopColor="#fff" />
                <stop offset=".16" stopColor="#81838e" />
                <stop offset=".26" stopColor="#22242c" />
                <stop offset=".38" stopColor="#fcfcff" />
                <stop offset=".44" stopColor="#a3a7b5" />
                <stop offset=".57" stopColor="#3a3b45" />
                <stop offset=".74" stopColor="#fff" />
                <stop offset=".81" stopColor="#777b88" />
                <stop offset=".92" stopColor="#25252a" />
                <stop offset="1" stopColor="#fff" />
              </linearGradient>
              <g id="ring" fill="none" transform="rotate(-19 450 240)">
                <ellipse cx="450" cy="240" rx="396" ry="147" stroke="url(#chrome)" strokeWidth="15" />
                <ellipse cx="450" cy="240" rx="394" ry="145" stroke="#080912" strokeOpacity=".65" strokeWidth="6" />
                <ellipse cx="450" cy="240" rx="391" ry="142" stroke="url(#chrome)" strokeWidth="4" />
                <ellipse cx="450" cy="240" rx="401" ry="152" stroke="white" strokeOpacity=".65" />
                <ellipse className="intro-shine" cx="450" cy="240" rx="396" ry="147" pathLength="100" stroke="white" strokeWidth="2" strokeDasharray="6 44" />
              </g>
              <clipPath id="front"><rect y="240" width="900" height="220" transform="rotate(-19 450 240)" /></clipPath>
            </defs>
            <use href="#ring" />
          </svg>
          <h1>SHOP.CO</h1>
          <svg viewBox="0 0 900 480" className="intro-orbit">
            <use href="#ring" clipPath="url(#front)" />
            <path className="intro-star" fill="#ff5426" d="M700 9 Q704 70 764 73 Q704 77 700 137 Q696 77 636 73 Q696 70 700 9" />
          </svg>
        </div>
        <div className="intro-bottom" aria-hidden="true">
          <div className="intro-caption">
            <span>Завантаження</span>
            <span className="intro-count">
              <span>{Array.from({ length: 101 }, (_, i) => <b key={i}>{i}%</b>)}</span>
            </span>
          </div>
          <div className="loader" />
        </div>
      </div>
    );
  }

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
              <Route path="/product/:id" element={<ProductDetails cart={cart} addToCart={toggleProduct} promos={promocodes} />} />
              <Route path="/" element={<Home/>} />
              <Route path="/items" element={<Items/>} />
              <Route path="/about" element={<About/>} />
              <Route path="/contacts" element={<Contacts/>} />
              <Route path="/checkout" element={<Checkout cart={cart} promos={promocodes}/>} />
              <Route path="/cart" element={<Cart cart={cart} increaseQuantity={increaseQuantity} decreaseQuantity={decreaseQuantity} removeFromCart={removeFromCart}/>} />
            </Routes>
          </div>
        </BrowserRouter>
      </div>
    </>
  )

  function toggleProduct(product, size) {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      removeFromCart(product.id);
    } else {
      addToCart(product, size);
    }
  }

  function addToCart(product, size) {
    toast.success('Товар добавлено до кошика!', {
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
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1, size: item.size }
          : item
      ));

    } else {
      setCart([
        ...cart,
        { id: product.id, quantity: 1, size: size }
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