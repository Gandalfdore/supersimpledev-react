import axios from 'axios'
import { useEffect, useState } from 'react'
import './HomePage.css'
import { Header } from '../../components/Header'
import { ProductContainer } from './ProductContainer'

export function HomePage({cartItemsData, loadCartItemsData}) {
    const [productsData, setProductsData] = useState([]);

    useEffect(() => {
        const getProductsData = async () => {
            const response = await axios.get('/api/products');
            setProductsData(response.data);
        };
        getProductsData();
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
                            <ProductContainer key={product.id} product={product} loadCartItemsData={loadCartItemsData}/>
                        )
                    })}
                </div>
            </div>
        </>
    );
};
