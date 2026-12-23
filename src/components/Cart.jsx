import './Cart.css'

import { clothes } from "./../data";
import {Link} from "react-router-dom"

export default function Cart({cart, removeFromCart, increaseQuantity, decreaseQuantity}){
    const cartProducts = cart.map(item => {
        const product = clothes.find(
            product => product.id === item.id
        );

        return {
            ...product,
            quantity: item.quantity,
            size: item.size
        };
    });

    return (
        <div className="cart-block">
            <Link className="backs" to="/items">Назад к товарам</Link>
            <h3>Мій кошик</h3>
            <div className="blocks">
                <div className="cart-left-block">
                    {cartProducts.map(product => {
                        return (<div className="cart-item">
                            <img src={product.image} alt="" />
                            <div className="desc">
                                <p className="cart-name">{product.title}</p><br />
                                <p className="cart-size">Розмир: {product.size}</p>
                                <br /><p className="cart-price">{product.price} грн</p>
                                <div className="cart-add">
                                    <button onClick={() => decreaseQuantity(product.id)}>-</button>
                                    <p>{product.quantity}</p>
                                    <button onClick={() => increaseQuantity(product.id)}>+</button>
                                </div>

                                <button onClick={() => removeFromCart(product.id)} className="cart-remove">🗑️</button>
                            </div>
                        </div>)
                    })}
                </div>
                <div className="cart-right-block">
                    <p className="cr-title">Ваше замовлення</p>
                    <div className="cr-main">
                        <div className="cr-left">
                            <p className="cr-p">Товари ({getCartSize()})</p>
                            <p className="cr-price">Разом</p>
                        </div>
                        <div className="cr-right">
                            <p className="cr-p">{getCartPrice()} грн</p>
                            <p className="cr-price">{getCartPrice()} грн</p>
                        </div>
                    </div>
                    <Link to="/checkout"><button>Оформити замовлення</button></Link>
                </div>
            </div>
        </div>
    );

    function getCartSize(){
        let size = 0;
        cart.map(el => {
            size += el.quantity
        })
        return size;
    }

    function getCartPrice(){
        let price = 0;
        cartProducts.map(product => {
            price += product.price * product.quantity;
        });
        return price
    }
}