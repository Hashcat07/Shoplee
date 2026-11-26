import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const { addItems } = useOutletContext();
  const [quantity, setQuantity] = useState({});
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
          throw new Error(response.status);
        }

        const data = await response.json();
        setProducts(data);
        console.log(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  function handleChange(id, value) {
    setQuantity((prev) => ({
      ...prev,
      [id]: value === "" ? "" : Math.max(1, Number(value)),
    }));
  }

  function increment(prodId) {
    setQuantity((prev) => ({ ...prev, [prodId]: (prev[prodId] || 1) + 1 }));
  }

  function decrement(prodId) {
    setQuantity((prev) => ({
      ...prev,
      [prodId]: Math.max((prev[prodId] || 1) - 1, 1),
    }));
  }

  return (
    <div>
      <div className="title">
        <h1>Shop</h1>
      </div>
      <div className="productContainer">
        {loading && <p>Loading.....</p>}
        {error && <p>Error: {error}</p>}
        {!loading &&
          !error &&
          products.map((product) => {
            return (
              <div key={product.id}>
                <img
                  src={product.image}
                  alt={product.title}
                  width="auto"
                  height="100px"
                />
                <h4>{product.title}</h4>
                <h4>{product.price}</h4>
                <button
                  className="decrement"
                  onClick={() => decrement(product.id)}
                >
                  -
                </button>
                <input
                  type="text"
                  value={quantity[product.id] ?? 1}
                  onChange={(e) => handleChange(product.id, e.target.value)}
                ></input>
                <button
                  className="decrement"
                  onClick={() => increment(product.id)}
                >
                  +
                </button>
                <button
                  className="submit"
                  onClick={() => addItems(product, Number(quantity[product.id]??1))}
                >
                  Add to Cart
                </button>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Shop;
