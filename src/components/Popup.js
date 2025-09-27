import '../styles/popup.css';

export default function Popup({ product, onClose, increment, decrement, removeFromCart }) {
  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button className="popup-close" onClick={onClose}>X</button>
        <h2>Items in Cart</h2>
        {product.map((val) => (
          val.addedToCart === 1 && (
            <div key={val.id} className="popup-item">
              <span>{val.name}</span>
              <div className="popup-controls">
                <button onClick={() => increment(val.id)}>+</button>
                <span>{val.ordered_q}</span>
                <button onClick={() => decrement(val.id)}>-</button>
                <span>Rs. {val.ordered_q * val.price}</span>
                <button onClick={() => removeFromCart(val.id)}>Delete</button>
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  );
}
