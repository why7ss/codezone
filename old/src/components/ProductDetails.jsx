import { useParams } from "react-router-dom";
import items from "./../data";
import './ProductDetails.css';
import {Link} from "react-router-dom"

function ProductDetails({ addToCart, cart }) {
  const { id } = useParams();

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
        <h3>{product.title}</h3><br/>
        <span>{product.category}</span>
        <h3>{product.price} грн</h3>
        <p className="description">{product.description}</p><br />
        <div className="sizely">
          <p className="sizely_text">Розмир: </p>
          <button className="active">S</button>
          <button>M</button>
          <button>L</button>
          <button>XL</button>
        </div><br />
        <button onClick={() => addToCart(product)} className="bigbutton">{hasCartItem(id) ? "Убрати с кошика" : "Додати до кошика"}</button><br />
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

  function hasCartItem(id){
    return cart.find(item => item.id === product.id)
  }
}

export default ProductDetails;