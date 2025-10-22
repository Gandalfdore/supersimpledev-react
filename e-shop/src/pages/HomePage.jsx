import './HomePage.css'
import { Header } from '../components/Header'
import { ProductContainer } from '../components/ProductContainer'
import { products } from '../../starting-code/data/products'

export function HomePage() {

    fetch('http://localhost:3000/api/products')
    .then((response) => {return response.json()})
    .then(data => {
        console.log(data);
    });
    
    return (
        <>
        <title>Home</title>
        <link rel="icon" type="image/png" href="/home-favicon.png" />
        
            <Header />
            <div className="home-page">
            <div className="products-grid">
                {products.map((product) => {
                    return (
                        <ProductContainer key={product.id} product={product}/>
                    )
                })}
            </div>
            </div>
        </>
    );
};
