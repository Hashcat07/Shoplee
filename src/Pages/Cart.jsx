import { useOutletContext, Link } from "react-router";
import styles from "../styles/Cart.module.css";

const Cart = () => {
  const { cartItems, removeItems, increment, decrement } = useOutletContext();

  function handleTotal() {
    let total = 0;

    cartItems.forEach((cart) => {
      total += cart.quantity * cart.price;
    });

    return total;
  }

  return (
    <div>
      <div className={styles.cartHeader}>
        <h1>Cart</h1>
      </div>

      <div className={styles.cartContainer}>
        {cartItems.length === 0 ? (
          <div className={styles.emptyCart}>
            <p>Your cart is empty!</p>
            <Link className={styles.shopLink} to="/shop">
              Go to Shop to add Items
            </Link>
          </div>
        ) : (
          <>
            {cartItems.map((items) => {
              return (
                <div className={styles.itemCard} key={items.id}>
                  <div className={styles.details}>
                    <img src={items.image} alt={items.title} />

                    <div className={styles.info}>
                      <p>{items.title}</p>
                      <p>${items.price} each</p>
                    </div>
                  </div>

                  <div className={styles.actions}>
                    <div className={styles.quantityControls}>
                      <button onClick={() => decrement(items.id)}>-</button>

                      <input type="number" value={items.quantity} readOnly />

                      <button onClick={() => increment(items.id)}>+</button>
                    </div>

                    <div className={styles.total}>
                      <p>
                        Subtotal: ${(items.quantity * items.price).toFixed(2)}
                      </p>
                    </div>

                    <button
                      className={styles.removeButton}
                      onClick={() => removeItems(items.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}

            <div className={styles.cartTotal}>
              <h2>Total: ${handleTotal().toFixed(2)}</h2>
              <button className={styles.checkoutButton}>Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
