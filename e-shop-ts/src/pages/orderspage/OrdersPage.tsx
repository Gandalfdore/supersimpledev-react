import { useEffect, useState, Fragment } from 'react'
import axios from 'axios'
import { Link } from 'react-router';
import './OrdersPage.css'
import { Header } from '../../components/Header'
import buyAgainIcon from '../../assets/images/icons/buy-again.png'
import dayjs from 'dayjs';

export function OrdersPage({ cartItemsData }) {
    const [ordersData, setOrdersData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        const getOrdersData = async () => {
            try {
                setIsLoading(true);
                const response = await axios.get('/api/orders?expand=products')
                setOrdersData(response.data);
            } catch (error) {
                setError(error);
            } finally {
                setIsLoading(false);
            }
        };
        getOrdersData();
    }, []);

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    return (
        <>
            <title>Orders</title>
            <link rel="icon" type="image/png" href="/orders-favicon.png" />

            <Header cartItemsData={cartItemsData} />

            <div className="orders-page">
                <div className="page-title">Your Orders</div>

                <div className="orders-grid">
                    {ordersData.map((order) => {
                        return (
                            <div className="order-container" key={order.id}>

                                <div className="order-header">
                                    <div className="order-header-left-section">
                                        <div className="order-date">
                                            <div className="order-header-label">Order Placed:</div>
                                            <div>{dayjs(order.orderTimeMs).format('MMMM D')}</div>
                                        </div>
                                        <div className="order-total">
                                            <div className="order-header-label">Total:</div>
                                            <div>${(order.totalCostCents / 100).toFixed(2)}</div>
                                        </div>
                                    </div>

                                    <div className="order-header-right-section">
                                        <div className="order-header-label">Order ID:</div>
                                        <div>{order.id}</div>
                                    </div>
                                </div>

                                <div className="order-details-grid">
                                    {order.products.map((product) => {
                                        return (
                                            <Fragment key={product.productId}>
                                            <div className="product-image-container">
                                                <img src={product.product.image} />
                                            </div>

                                            <div className="product-details">
                                                <div className="product-name">
                                                    {product.product.name}
                                                </div>
                                                <div className="product-delivery-date">
                                                    Arriving on: {dayjs(product.product.estimatedDeliveryTimeMs).format('MMMM D')}
                                                </div>
                                                <div className="product-quantity">
                                                    Quantity: {product.product.quantity}
                                                </div>
                                                <button className="buy-again-button button-primary">
                                                    <img className="buy-again-icon" src={buyAgainIcon} />
                                                    <span className="buy-again-message">Add to Cart</span>
                                                </button>
                                            </div>

                                            <div className="product-actions">
                                                <Link to={`/tracking/${order.id}/${product.productId}`}>
                                                    <button className="track-package-button button-secondary">
                                                        Track package
                                                    </button>
                                                </Link>
                                            </div>
                                            </Fragment>
                                        )
                                    })}

                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    );
}