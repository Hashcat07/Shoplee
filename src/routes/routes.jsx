import Home from "../Pages/Home"
import Cart from "../Pages/Cart"
import Shop from "../Pages/Shop" 
import App from "../App"
const routes=[
    {
        path:"/",
        element: <App/>,
        children:[
            {index:true,element:<Home/>}
        ]
    },
    {
        path:"shop",
        element:<Shop/>,
    },
    {
        path:"cart",
        element: <Cart/>,
    },
]

export default routes