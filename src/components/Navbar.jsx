import { Link } from "react-router"

const Navbar=()=>{
    return (
        <nav>
        <div>
            <h3>Shoplee</h3>
        </div>
        <div>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/shop">Shop</Link></li>
                <li><Link to="/cart">Cartz</Link></li>
            </ul>
        </div>
        </nav>
    )
}

export default Navbar