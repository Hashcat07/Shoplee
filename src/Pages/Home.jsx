import { useNavigate } from "react-router";

const Home=()=>{
    const navigate = useNavigate();
    return (
        <div>
            <h1>Welcome to MyStore</h1>
            <p>Quality products at fair prices. Browse our collection today.</p>
            <button onClick={()=>navigate("/shop")}>Start shopping</button>
        </div>
    )
}

export default Home