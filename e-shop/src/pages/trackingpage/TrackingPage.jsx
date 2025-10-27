import './TrackingPage.css'
import { Header } from '../../components/Header'
import { useEffect, useState, Fragment } from 'react'
import { Link, useParams } from 'react-router'
import axios from 'axios'
import dayjs from 'dayjs'

export function TrackingPage({ cartItemsData }) {

    const { orderId, productId } = useParams();

    const [trackingData, setTrackingData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getTrackingData = async () => {
            try {
                setIsLoading(true);
                const response = await axios.get(`/api/orders/${orderId}?expand=products`)
                setTrackingData(response.data)
                console.log(response.data);
            } catch (error) {
                setError(error);
            } finally {
                setIsLoading(false);
            }
        };
        getTrackingData();
    }, [orderId]);

    const getDeliveryProgress = function (
        estimatedDeliveryTimeMs,
        orderTimeMs
    ) {
        const totTimeRequired = estimatedDeliveryTimeMs - orderTimeMs;
        const timeElapsed = dayjs().valueOf() - orderTimeMs;
        const progressPercentage = (timeElapsed / totTimeRequired) * 100;
        console.log(progressPercentage);
        return progressPercentage > 100 ? 100 : progressPercentage;
    };

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    return (
        <>
            <title>Tracking</title>
            <link rel="icon" type="image/png" href="/checkout-favicon.png" />

            <Header cartItemsData={cartItemsData} />

            <div className="tracking-page">
                <div className="order-tracking">
                    <Link className="back-to-orders-link link-primary" to="/orders">
                        View all orders
                    </Link>

                    {trackingData.products.map(product => {
                        if (product.productId === productId)
                            {
                                const deliveryProgress = getDeliveryProgress(product.estimatedDeliveryTimeMs, trackingData.orderTimeMs);
                                return (
                                <Fragment key={product.productId}>
                                    <div className="delivery-date">
                                        {deliveryProgress !== 100 ? 
                                        `Arriving on ${dayjs(product.estimatedDeliveryTimeMs).format('MMMM D')}` 
                                        : `Delivered on ${dayjs(product.estimatedDeliveryTimeMs).format('MMMM D')}`}
                                    </div>

                                    <div className="product-info">
                                        {product.product.name}
                                    </div>

                                    <div className="product-info">
                                        Quantity: {product.quantity}
                                    </div>

                                    <img className="product-image" src={product.product.image} />

                                    <div className="progress-labels-container">
                                        <div className={`progress-label ${deliveryProgress < 33 ? 'current-status' : ''}`}>
                                            Preparing
                                        </div>
                                        <div className={`progress-label ${deliveryProgress > 33 && deliveryProgress < 100 ? 'current-status' : ''}`}>
                                            Shipped
                                        </div>
                                        <div className={`progress-label ${deliveryProgress === 100 ? 'current-status' : ''}`}>
                                            Delivered
                                        </div>
                                    </div>

                                    <div className="progress-bar-container">
                                        <div className="progress-bar" style={{width: `${deliveryProgress}%`}}></div>
                                    </div>
                                </Fragment>
                            )
                            }
                    })}
                </div>
            </div>
        </>
    );
}