import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../../components/Header';
import './HomePage.css';
import { ProductGrid } from './productsGrid';
export function HomePage({ cart, loadCart }) {
    const [products, setProducts] = useState([])

    useEffect(() => {
        const getHomeData = async () => {
            const response = await axios.get('/api/products')
            setProducts(response.data)
        };
        getHomeData();
    }, [])

    return (
        <>
            <title>Ecomerce</title>
            <Header cart={cart} />

            <div className="home-page">
                <ProductGrid products={products} loadCart={loadCart} />
            </div>
        </>
    );
}