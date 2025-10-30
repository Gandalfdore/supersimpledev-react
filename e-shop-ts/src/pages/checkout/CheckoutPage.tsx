import './CheckoutPage.css'
import { CheckoutHeader } from './CheckoutHeader'
import { CartItemContainer } from './CartItemContainer'
import { PaymentSummary } from './PaymentSummary'

type CheckoutPageProps = {
    cartItemsData: {
        product: {
            productId: string;
            image: string;
            name: string;
            priceCents: number;
        };
        quantity: number;
        deliveryOptionId: string;
    }[];
    loadCartItemsData: () => Promise<void>;
};

export function CheckoutPage({cartItemsData, loadCartItemsData}: CheckoutPageProps) {
    return (
        <>
        <title>Checkout</title>
        <link rel="icon" type="image/png" href="/checkout-favicon.png" />

            <CheckoutHeader />
            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <div className="order-summary">
                        {cartItemsData.map(item => {
                            return (<CartItemContainer key={item.productId} item={item} loadCartItemsData={loadCartItemsData} />)
                        })}
                    </div>

                    <PaymentSummary cartItemsData={cartItemsData} loadCartItemsData={loadCartItemsData} />
                </div>
            </div>
        </>
    );
}