import './PaymentSummary.css'
import axios from 'axios'

import { useState, useEffect } from 'react'

export function PaymentSummary({loadCartItemsData}) {

    const [paymentSummaryData, setPaymentSummaryData] = useState(null);

    useEffect(() => {
        const getPaymentSummaryData = async () => {
            const response = await axios.get('/api/payment-summary');
            setPaymentSummaryData(response.data);
        }
        getPaymentSummaryData();
    }, [loadCartItemsData]);

    if (!paymentSummaryData) {
        return <div>Loading...</div>;
    }

    return (
        <div className="payment-summary">
            <div className="payment-summary-title">
                Payment Summary
            </div>

            <div className="payment-summary-row">
                <div>Items (3):</div>
                <div className="payment-summary-money">${(paymentSummaryData.productCostCents / 100).toFixed(2)}</div>
            </div>

            <div className="payment-summary-row">
                <div>Shipping &amp; handling:</div>
                <div className="payment-summary-money">${(paymentSummaryData.shippingCostCents / 100).toFixed(2)}</div>
            </div>

            <div className="payment-summary-row subtotal-row">
                <div>Total before tax:</div>
                <div className="payment-summary-money">${(paymentSummaryData.totalCostBeforeTaxCents / 100).toFixed(2)}</div>
            </div>

            <div className="payment-summary-row">
                <div>Estimated tax (10%):</div>
                <div className="payment-summary-money">${(paymentSummaryData.taxCents / 100).toFixed(2)}</div>
            </div>

            <div className="payment-summary-row total-row">
                <div>Order total:</div>
                <div className="payment-summary-money">${(paymentSummaryData.totalCostCents / 100).toFixed(2)}</div>
            </div>

            <button className="place-order-button button-primary">
                Place your order
            </button>
        </div>
    )
}