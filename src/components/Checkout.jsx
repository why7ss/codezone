import './Checkout.css'

import { clothes } from "./../data";
import {Link} from "react-router-dom"
import { useState, useEffect } from "react";
import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';


export default function Checkout({cart, promos}){
    const cartProducts = cart.map(item => {
        const product = clothes.find(
            product => product.id === item.id
        )

        return {
            ...product,
            quantity: item.quantity,
            size: item.size
        }
    })

    const [name, setName] = useState("")
    const [phone, setPhone] = useState("")
    const [email, setEmail] = useState("")
    const [deliveryType, setDeliveryType] = useState("new")
    const [pay, setPay] = useState("online")

    const [city, setCity] = useState("")
    const [cities, setCities] = useState([])
    const [selectedCity, setSelectedCity] = useState(null)

    const [viddils, setViddils] = useState([])
    const [selectedViddil, setSelectedViddil] = useState("")

    useEffect(() => {
        if (city.length < 2) {
            setCities([]);
            return;
        }

        const timer = setTimeout(() => {
            searchCities(city);
        }, 500);

        return () => clearTimeout(timer);

    }, [city]);

    useEffect(() => {
        const cityRef = selectedCity?.DeliveryCity || selectedCity?.Ref;
        if (!cityRef) {
            setViddils([]);
            return;
        }

        const timer = setTimeout(() => {
            searchViddil(cityRef);
        }, 500);

        return () => clearTimeout(timer);
    }, [selectedCity]);

    

    return (
        <>
            <div className="checkout-block">
                <h3>Оформлення замовлення</h3>
                <div className="checkout-main">
                    <div className="checkout-left">
                        <div className="checkout-items">
                            <h4>Товар у замовленни</h4><br />
                            {cartProducts.map(product => {
                            return (<div key={product.id} className="cart-item checkout-item">
                                <img src={product.image} alt="" />
                                <div className="desc">
                                    <p className="cart-name">{product.title}</p><br />
                                    <br /><br /><p className="cart-size">Розмир: {product.sizes.join(" ")}</p>
                                    <br /><p className="cart-price">{product.price} грн</p>
                                </div>
                            </div>)
                        })}
                        </div>
                        <div className="details">
                            <h4>Дани отримувача</h4>
                            <div className="details-buttons">
                                <input type="text" required placeholder="Призвище та имя" value={name} onChange={(e) => setName(e.target.value)}/>
                                <input type="tel" required placeholder="Телифон" value={phone} onChange={(e) => setPhone(e.target.value)}/>
                                <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                                <input type="text" required placeholder="Город" value={city} onChange={(e) => { setCity(e.target.value); setSelectedCity(null); }}/>
                                
                                <select className="cities-list" value={selectedCity?.Ref || ""} onChange={(e) => {
                                        let found = cities.find(item => item.Ref === e.target.value);
                                        if (found) {
                                            setSelectedCity(found);
                                            setCity(found.Present);
                                            setCities([]);
                                        }
                                    }}>
                                {cities.map((item) => (
                                    <option key={item.Ref} value={item.Ref}>
                                        {item.Present}
                                    </option>
                                ))}
                                </select>

                                <select name="viddil" id="viddil" value={selectedViddil} onChange={(e) => setSelectedViddil(e.target.value)}>
                                    {
                                        viddils.map((item) => {
                                            const label = item.DescriptionRu || item.Description;
                                            return (<option key={item.Ref} value={label}>
                                                {label}
                                            </option>)
                                    })}
                                </select>
                            </div>
                            <div className="more-details">
                                <div className="left-details info-details">
                                    <h4 className='details-choose'>Спосыб доставки</h4>
                                    <input type="radio" name="delivery" value="new" id="new" checked={deliveryType === "new"} onChange={(e) => setDeliveryType(e.target.value)} />
                                    <label htmlFor="new">Нова Пошта</label>
                                    <br /><input type="radio" name="delivery" value="ukr" id="ukr" checked={deliveryType === "ukr"} onChange={(e) => setDeliveryType(e.target.value)} />
                                    <label htmlFor="ukr">Укр Пошта</label>
                                </div>
                                <div className="right-details info-details">
                                    <h4 className='details-choose'>Спосыб оплати</h4>
                                    <input type="radio" name="pay" value="online" id="online" checked={pay === "online"} onChange={(e) => setPay(e.target.value)} />
                                    <label htmlFor="online">Оплата картою онлайн</label>
                                    <br /><input type="radio" name="pay" value="offline" id="offline" checked={pay === "offline"} onChange={(e) => setPay(e.target.value)} />
                                    <label htmlFor="offline">Оплата при отриманни</label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="cart-right-block checkout-right">
                        <p className="cr-title">Пидсумок замовлення</p>
                        <div className="cr-main">
                            <div className="cr-left">
                                <p className="cr-p">Товари ({getCartSize()})</p>
                                <p className="cr-p">Доставка</p>
                                <p className="cr-price">Разом</p>
                            </div>
                            <div className="cr-right">
                                <p className="cr-p">{getCartPrice()} грн</p>
                                <p className="cr-p">вид 70 грн</p>
                                <p className="cr-price">{getAllPrice()} грн</p>
                            </div>
                        </div>
                        <button onClick={() => processOrder()}>Пидтвердити замовлення</button>
                    </div>
                </div>        
            </div>
        </>
    )

    async function searchViddil(cityRef) {
        try {
            const response = await fetch("https://api.novaposhta.ua/v2.0/json/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    apiKey: "5543d3f63a80cde63ab5f229ba09dbda",
                    modelName: "Address",
                    calledMethod: "getWarehouses",
                    methodProperties: {
                        CityRef: cityRef,
                        Limit: "500",
                        Page: "1",
                    },
                }),
            });

            const result = await response.json();
            if (result.success) {
                setViddils(result.data || []);
            } else {
                console.error(result.errors);
                setViddils([]);
            }
        } catch (error) {
            console.error("Помилка:", error);
        }
    }

    async function searchCities(value) {
        try {
            const response = await fetch(       
                "https://api.novaposhta.ua/v2.0/json/",
                {
                    method: "POST",
                    headers: {
                    "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        apiKey: "5543d3f63a80cde63ab5f229ba09dbda",
                        modelName: "Address",
                        calledMethod: "searchSettlements",
                        methodProperties: {
                            CityName: value,
                            Limit: "10",
                            Page: "1"
                        }
                    })
                }
            );

            const result = await response.json();
            if (result.success) {
                setCities(result.data[0]?.Addresses || []);
            } else {
                console.log(result.errors);
                setCities([]);
            }
        } catch (error) {
            console.log("Помилка:", error);
        }
    }


    function processOrder(){
        if(cart.length < 1){
            alert("пустий кошик!")
            return;
        }

        Swal.fire({
            title: 'Готово',
            text: 'Замовлення оформлено',
            icon: 'success',
            confirmButtonText: 'Ок',
        });

        emailjs.send("service_z52k19f", "template_8iqz4ul", {
            name: name,
            phone: phone,
            email: email,
            deliveryType: deliveryType,
            pay: pay,
            city: city,
            viddil: selectedViddil,
            orders: cartProducts.map(p => `${p.title} x${p.quantity}`).join(", "),
            totalPrice: getCartPrice()
        }, "sYASmS4Ac7VarEjML");
    }

    function getCartSize(){
        let size = 0;
        cart.map(el => {
            size += el.quantity
        })
        return size;
    }

    function getCartPrice(){
        let price = 0
        cartProducts.map(product => {
            price += product.price * product.quantity
        })
        return price
    }

    function getAllPrice(){
        return getCartPrice() + 70
    }
}