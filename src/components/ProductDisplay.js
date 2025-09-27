import { useState } from "react";
import { ProductData } from "../data/ProductData";
import Popup from "./Popup";
import "../styles/productdisplay.css";

export default function ProductDisplay(props) {
  const [product, setProduct] = useState(ProductData);

  function increment(id) {
    let IA = product.map((val) => {
      if (val.id === id) {
        return { ...val, ordered_q: val.ordered_q + 1 };
      } else return val;
    });
    setProduct(IA);
  }

  function addToCart(id) {
    let CA = product.map((val) => {
      if (val.id === id) {
        return { ...val, addedToCart: 1 };
      } else return val;
    });

    let count = 0;
    CA.forEach((val) => {
      if (val.addedToCart === 1) count++;
    });

    props.headerCount(count);
    setProduct(CA);
    props.setShowPopup(true); 
  }

  function decrement(id) {
    let DA = product.map((val) => {
      if (val.id === id) {
        if (val.ordered_q > 0) {
          return { ...val, ordered_q: val.ordered_q - 1 };
        } else {
          return val;
        }
      } else return val;
    });
    setProduct(DA);
  }

  function removeFromCart(id) {
    let updated = product.map((val) => {
      if (val.id === id) return { ...val, addedToCart: 0, ordered_q: 0 };
      return val;
    });
    let count = updated.filter((val) => val.addedToCart === 1).length;
    props.headerCount(count);
    setProduct(updated);
  }

  return (
    <>
      <div className="grid grid-3">
        {product.map((val) => {
          if (props.display === "all" || val.cate === props.display) {
            return (
              <div key={val.id} className="grid-sec">
                <img src={val.imgurl} alt={val.name} />
                <h2>{val.name}</h2>
                <div>
                  <span>Rs.{val.price}</span> --<span>{val.quantity}</span>
                </div>
                <div>
                  <button onClick={() => increment(val.id)}>+</button>--
                  <span>Rs. {val.ordered_q * val.price}</span>--
                  <button onClick={() => decrement(val.id)}>-</button>--
                  <span>{val.ordered_q * val.quantity} qty</span>
                </div>
                <button onClick={() => addToCart(val.id)}>Add to cart</button>
              </div>
            );
          } else return null;
        })}
      </div>

      {props.showPopup && (
        <Popup 
          product={product} 
          onClose={() => props.setShowPopup(false)} 
          increment={increment} 
          decrement={decrement} 
          removeFromCart={removeFromCart}
        />
      )}

    </>
  );
}
