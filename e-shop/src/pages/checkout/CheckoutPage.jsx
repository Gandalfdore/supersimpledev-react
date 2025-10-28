import './CheckoutPage.css'
import { CheckoutHeader } from './CheckoutHeader'
import { CartItemContainer } from './CartItemContainer'
import { PaymentSummary } from './PaymentSummary'

export function CheckoutPage({cartItemsData, loadCartItemsData}) {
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