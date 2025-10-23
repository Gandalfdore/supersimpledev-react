import axios from 'axios'
import { useEffect, useState } from 'react'
import './HomePage.css'
import { Header } from '../components/Header'
import { ProductContainer } from '../components/ProductContainer'

export function HomePage() {
    const [productsData, setProductsData] = useState([]);
    const [cartItemsData, setCartItemsData] = useState([]);

    useEffect(() => {
        axios.get('/api/products')
            .then(response => {
                setProductsData(response.data);
            })

        axios.get('/api/cart-items')
            .then(response => {
                setCartItemsData(response.data);
                console.log(cartItemsData);
            })
    }, []);

    return (
        <>
        <title>Home</title>
        <link rel="icon" type="image/png" href="/home-favicon.png" />
        
            <Header cartItemsData={cartItemsData} />
            <div className="home-page">
                <div className="products-grid">
                    {productsData.map((product) => {
                        return (
                            <ProductContainer key={product.id} product={product}/>
                        )
                    })}
                </div>
            </div>
        </>
    );
};
