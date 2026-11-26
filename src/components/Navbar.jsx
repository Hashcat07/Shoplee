import { Link } from "react-router"

const Navbar=({cartItems})=>{
    return (
        <nav>
        <div>
            <h1>Shoplee</h1>
        </div>
        <div>
            <ul className="nav-list">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/shop">Shop</Link></li>
                <li><Link to="/cart">Cart ({cartItems.length})</Link></li>
            </ul>
        </div>
        </nav>
    )
}

export default Navbar