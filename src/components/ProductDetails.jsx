import { useParams } from "react-router-dom";
import items from "./../data";
import './ProductDetails.css';
import {Link} from "react-router-dom"
import { ToastContainer, toast } from 'react-toastify';
import { useState } from 'react'
import 'react-toastify/dist/ReactToastify.css';

function ProductDetails({ addToCart, cart, promos }) {
  const { id } = useParams();

  const [size, setSize] = useState()
  const [promo, setPromo] = useState()

  const product = items.find(
    item => item.id === Number(id)
  );

  if (product == null) {
    return <h2>Товар не знайдено</h2>;
  }

  return (
    <div className="product-details">
      <Link className="back" to="/items">Назад к товарам</Link>
      <img src={product.image} alt={product.title} />
      <div className="main-product">
        <h3>{product.title}</h3>
        <span>{product.category}</span>
        <h3>{getPrice(product)} грн</h3>
        <p className="description">{product.description}</p><br />
        <div className="sizely">
          <p className="sizely_text">Розмир: </p>
          <button className={size === "S" ? "active" : ""} onClick={() => setSize("S")}>S</button>
          <button className={size === "M" ? "active" : ""} onClick={() => setSize("M")}>M</button>
          <button className={size === "L" ? "active" : ""} onClick={() => setSize("L")}>L</button>
          <button className={size === "XL" ? "active" : ""} onClick={() => setSize("XL")}>XL</button>
        </div><br />
        <input onChange={(el) => setPromo(el.target.value)} type="text" placeholder="Промокод" /><br />
        {getPromoStroka()}<br/>
        <button onClick={() => {
          if(size == null || size == undefined || !size){
            alert("вы не выбрали размер")
            return
          }
          addToCart(product, size);
        }} className="bigbutton">{hasCartItem(id) ? "Убрати с кошика" : "Додати до кошика"}</button><br />
        <h2>Характеристики</h2><br />
        <div className="chara_block">
          <p className="characteristics">Матеріал: <b>{product.characteristics.material}</b></p>
          <p className="characteristics">Цвет: <b>{product.characteristics.color}</b></p>
          <p className="characteristics">Сезон: <b>{product.characteristics.season}</b></p>
          <p className="characteristics">Стиль: <b>{product.characteristics.style}</b></p>
          <p className="characteristics">Страна: <b>{product.characteristics.country}</b></p>
        </div>
      </div>
    </div>
  );

  function getPrice(prod){
    if(!promo) return prod.price
    if(promos.includes(promo)) {
      return (prod.price * 0.8) + " (-20%)"
    }
    return prod.price
  }

  function getPromoStroka(){
    if(!promo || promo === "" || promo == undefined || promo == null){
      return ""
    }
    if(promos.includes(promo)){
      return (<p style={{background: "green", padding: "10px", color: "white"}}>Промокод верный -20%</p>)
    }
    return (<p style={{background: "red", padding: "10px", color: "white"}}>Неизвестный промокод</p>)
  }

  function hasCartItem(id){
    return cart.find(item => item.id === product.id)
  }
}

export default ProductDetails;