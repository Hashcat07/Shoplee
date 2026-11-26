import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import styles from "../styles/Shop.module.css";
import SuccessPopup from "../components/Popup";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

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
    setQuantity((prev) => ({
      ...prev,
      [prodId]: (prev[prodId] || 1) + 1,
    }));
  }

  function decrement(prodId) {
    setQuantity((prev) => ({
      ...prev,
      [prodId]: Math.max((prev[prodId] || 1) - 1, 1),
    }));
  }

  function handleAddToCart(product) {
    addItems(product, quantity[product.id] ?? 1);
    setSuccessMessage(`${product.title} added to cart`);
  }

  return (
    <div>
      <SuccessPopup
        message={successMessage}
        onClose={() => setSuccessMessage("")}
      />

      <div className={styles.title}>
        <h1>Shop</h1>
      </div>

      <div className={styles.productContainer}>
        {loading && <p className={styles.loading}>Loading.....</p>}
        {error && <p className={styles.error}>Error: {error}</p>}

        {!loading &&
          !error &&
          products.map((product) => {
            return (
              <div key={product.id}>
                <img src={product.image} alt={product.title} />

                <h4>{product.title}</h4>
                <h4>${product.price}</h4>

                <div className={styles.quantityControls}>
                  <button
                    className={styles.decrement}
                    onClick={() => decrement(product.id)}
                  >
                    -
                  </button>

                  <input
                    type="number"
                    min="1"
                    value={quantity[product.id] ?? 1}
                    onChange={(e) => handleChange(product.id, e.target.value)}
                  />

                  <button
                    className={styles.increment}
                    onClick={() => increment(product.id)}
                  >
                    +
                  </button>
                </div>

                <button
                  className={styles.submit}
                  onClick={() => handleAddToCart(product)}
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
