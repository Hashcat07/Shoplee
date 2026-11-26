import { useOutletContext, Link } from "react-router";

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
      <div className="cartHeader">
        <h1>Cart</h1>
      </div>

      <div className="cartContainer">
        {cartItems.length === 0 ? (
          <div>
            <p>Your cart is empty!</p>
            <Link to="/shop">Go to Shop to add Items</Link>
          </div>
        ) : (
          <>
            {cartItems.map((items) => {
              return (
                <div className="item-card" key={items.id}>
                  <div className="details">
                    <img
                      src={items.image}
                      alt={items.title}
                      width="auto"
                      height="100px"
                    />

                    <div className="info">
                      <p>{items.title}</p>
                      <p>{items.price} each</p>
                    </div>
                  </div>

                  <div className="actions">
                    <div>
                      <button
                        className="decrement"
                        onClick={() => decrement(items.id)}
                      >
                        -
                      </button>

                      <input type="number" value={items.quantity} readOnly />

                      <button
                        className="increment"
                        onClick={() => increment(items.id)}
                      >
                        +
                      </button>
                    </div>

                    <div className="total">
                      <p>
                        Subtotal: ${(items.quantity * items.price).toFixed(2)}
                      </p>
                    </div>

                    <button onClick={() => removeItems(items.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="cartTotal">
              <h2>Total: ${handleTotal().toFixed(2)}</h2>
              <button>Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
