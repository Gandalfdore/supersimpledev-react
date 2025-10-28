import './ProductContainer.css'
import { useState } from 'react'
import axios from 'axios'

function ScoresToStars(stars) {
    return (
        <img className="product-rating-stars" src={`images/ratings/rating-${String(stars.score * 10)}.png`} />
    )
};

export function ProductContainer({ product, loadCartItemsData }) {
    const [quantity, setQuantity] = useState(1);

    const addToCart = async (productId, quantity) => {
        await axios.post('/api/cart-items', {
            productId: productId,
            quantity: quantity
        });
        await loadCartItemsData();
    };

    return (
        <div className="product-container">
            <div className="product-image-container">
                <img className="product-image"
                    src={product.image} />
            </div>

            <div className="product-name limit-text-to-2-lines">
                {product.name}
            </div>

            <div className="product-rating-container">
                <ScoresToStars score={product.rating.stars} />
                <div className="product-rating-count link-primary">
                    {product.rating.count}
                </div>
            </div>

            <div className="product-price">
                ${(product.priceCents / 100).toFixed(2)}
            </div>

            <div className="product-quantity-container">
                <select value={quantity} onChange={(event) => setQuantity(Number(event.target.value))}>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                </select>
            </div>

            <div className="product-spacer"></div>

            <div className="added-to-cart">
                <img src="images/icons/checkmark.png" />
                Added
            </div>

            <button className="add-to-cart-button button-primary" onClick={() => addToCart(product.id, quantity)}>
                Add to Cart
            </button>
        </div>
    );
};