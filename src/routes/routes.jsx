import Home from "../Pages/Home"
import Cart from "../Pages/Cart"
import Shop from "../Pages/Shop" 
import App from "../App"
import ErrorPage from "../error/ErrorPage"
const routes=[
    {
        path:"/",
        element: <App/>,
        errorElement: <ErrorPage/>,
        children:[
            {index:true,element:<Home/>},
            {path:"shop",element:<Shop/>},
            {path:"cart",element: <Cart/>},
        ]
    },
   
]

export default routes