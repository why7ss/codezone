import { useState } from 'react';
import './Items.css';

import Item from './Item';

import items from "./../data";

const categories = [...new Set(
  items.map(clothing => clothing.category)
)];


export default function Items() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(99999999);
  const [size, setSize] = useState("");

  const filteredCategory = items.filter(function(clothing) {
    if (selectedCategory === "all") {
      return true;
    }
    return clothing.category === selectedCategory;
  });

  const filteredPrice = filteredCategory.filter(clothing =>
    clothing.title.toLowerCase().includes(search.toLowerCase()) && clothing.price >= minPrice && clothing.price <= maxPrice
  );

  const filteredSize = filteredCategory.filter(clothing =>
    size === "" ? true : clothing.sizes.includes(size) 
  );

  return (
    <>
        <div className="items_block">
            <h3>ТОВАРИ</h3>
            <div className="buttons">
                <button onClick={() => setSelectedCategory("all")} className={selectedCategory === "all" ? "item_button active" : "item_button"}>Уси товари</button>
                {categories.map(category => (
                  <button
                    className={selectedCategory === category ? "item_button active" : "item_button"}
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}

                <input className="searching" type="text" placeholder="Пошук" value={search} onChange={(e) => setSearch(e.target.value)}/>
            </div>
            <div className="buttons">
                <button onClick={() => {setMinPrice(0); setMaxPrice(99999999)}} className={minPrice === 0 && maxPrice === 99999999 ? "item_button active" : "item_button"}>Все</button>
                <button onClick={() => {setMinPrice(0); setMaxPrice(500)}} className={minPrice === 0 && maxPrice === 500 ? "item_button active" : "item_button"}>До 500</button>
                <button onClick={() => {setMinPrice(500); setMaxPrice(1000)}} className={minPrice === 500 && maxPrice === 1000 ? "item_button active" : "item_button"}>500-1000</button>
                <button onClick={() => {setMinPrice(1000); setMaxPrice(99999999)}} className={minPrice === 1000 && maxPrice === 99999999 ? "item_button active" : "item_button"}>Больше 1000</button>
            </div>
            <div className="buttons">
                <button onClick={() => setSize("")} className={size === "" ? "item_button active" : "item_button"}>Все розмиры</button>
                <button onClick={() => setSize("S")} className={size === "S" ? "item_button active" : "item_button"}>S</button>
                <button onClick={() => setSize("M")} className={size === "M" ? "item_button active" : "item_button"}>M</button>
                <button onClick={() => setSize("L")} className={size === "L" ? "item_button active" : "item_button"}>L</button>
                <button onClick={() => setSize("XL")} className={size === "XL" ? "item_button active" : "item_button"}>XL</button>
            </div>
            <div className="items">
                {filteredSize.map((el) => {
                    return <Item key={el.id} title={el.title} id={el.id} price={el.price + " $"} img={el.image}/>
                })}
            </div>
        </div>
    </>
  )
}