
import { useEffect, useState } from "react";

const Shop = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('https://fakestoreapi.com/products');

                if (!response.ok) {
                    throw new Error(response.status);
                }

                const data = await response.json();
                setProducts(data);
                console.log(data)
            }
            catch (err) {
                setError(err.message);
            }
            finally {
                setLoading(false);
            }
        };

        fetchData();

    }, []);

    return (
        <div>
            <div className="title">
                <h1>Shop</h1>
            </div>
            <div className="productContainer">
                {loading && <p>Loading.....</p>}
                {error && <p>Error: {error}</p>}
                {!loading && !error && products.map(product => {
                    return(
                        <div key={product.id}>
                            <img src={product.image} alt={product.title} width="auto" height="100px"/>
                            <h4>{product.title}</h4>
                            <h4>{product.price}</h4>
                            <button className="increment">+</button>
                            <input type="text" value='1'></input>
                            <button className="decrement">-</button>
                        </div>
                    )
                })}
            </div>
        </div>
    );
};

export default Shop;
