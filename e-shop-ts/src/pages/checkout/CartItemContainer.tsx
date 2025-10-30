import './CartItemContainer.css'
import axios from 'axios'
import { useState, useEffect } from 'react'
import dayjs from 'dayjs'

type DeliveryOption = {
    id: string;
    estimatedDeliveryTimeMs: number;
    priceCents: number;
};

type CartItemContainerProps = {
    item: {
        product: {
            id: string;
            image: string;
            name: string;
            priceCents: number;
        };
        quantity: number;
        deliveryOptionId: string;
    };
    loadCartItemsData: () => Promise<void>;
};

export function CartItemContainer({ item, loadCartItemsData }: CartItemContainerProps) {
    const [defaultDeliveryOptions, setDefaultDeliveryOptions] = useState<DeliveryOption[]>([]);
    const [chosenDeliveryOptionID, setChosenDeliveryOptionID] = useState(item.deliveryOptionId);

    const updateQuantity = async () => {
        await axios.put(`/api/cart-items/${item.product.id}`, { quantity: item.quantity + 1 });
        await loadCartItemsData();
    };

    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${item.product.id}`);
        await loadCartItemsData();
    };

    const updateDeliveryOption = async (deliveryOptionId: string) => {
        await axios.put(`/api/cart-items/${item.product.id}`, { deliveryOptionId: deliveryOptionId });
        await loadCartItemsData();
    };

    useEffect(() => {
        axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
            .then(response => {
                setDefaultDeliveryOptions(response.data);
            })
    }, []);

    // Compute it directly (no separate state needed)
    const chosenDeliveryOption = defaultDeliveryOptions.find((option: { id: string; estimatedDeliveryTimeMs: number; }) => option.id === chosenDeliveryOptionID);

    if (!chosenDeliveryOption) {
        return <div>Loading...</div>;
      }

    return (
        <>
        <div className="cart-item-container">
            <div className="delivery-date">
                Delivery date: {dayjs(chosenDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
            </div>

            <div className="cart-item-details-grid">
                <img className="product-image"
                    src={item.product.image} />

                <div className="cart-item-details">
                    <div className="product-name">
                        {item.product.name}
                    </div>
                    <div className="product-price">
                        ${(item.product.priceCents / 100).toFixed(2)}
                    </div>
                    <div className="product-quantity">
                        <span>
                            Quantity: <span className="quantity-label">{item.quantity}</span>
                        </span>
                        <span className="update-quantity-link link-primary" onClick={() => updateQuantity()}>
                            Update
                        </span>
                        <span className="delete-quantity-link link-primary" onClick={() => deleteCartItem()}>
                            Delete
                        </span>
                    </div>
                </div>

                <div className="delivery-options">
                    <div className="delivery-options-title">
                        Choose a delivery option:
                    </div>
                    {defaultDeliveryOptions.map(option => {
                        const priceString = option.priceCents === 0 ? "FREE Shipping" : `$${(option.priceCents / 100).toFixed(2)}`;
                        return (
                            <div className="delivery-option" key={option.id}>
                                <input type="radio" 
                                    checked={chosenDeliveryOptionID === option.id}
                                    onChange={() => {
                                        setChosenDeliveryOptionID(option.id); 
                                        updateDeliveryOption(option.id);
                                    }}
                                    className="delivery-option-input"
                                    name={`delivery-option-${item.product.id}`} />
                                <div>
                                    <div className="delivery-option-date">
                                        {dayjs(option.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                                    </div>
                                    <div className="delivery-option-price">
                                        {priceString}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
        </>
    )
}