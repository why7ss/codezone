import './Item.css'
import { Link } from "react-router-dom";

export default function Item({title, price, img, id}){
    return (
        <>
            <div className="item_block">
                <img src={img} alt=""/>
                <p className="title">{title}</p>
                <p className="price">{price}</p>
                <button>🛒</button>
                <Link className="details" to={`/product/${id}`}>
                    Детальніше
                </Link>
            </div>
        </>
    )
}