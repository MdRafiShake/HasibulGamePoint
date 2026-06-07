import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../components/home";
import Login from "../components/login";
import Register from "../components/register";
import Profile from "../childComponets/profile";
import Page from "../childComponets/page";
import Support from "../childComponets/Support";
import PaymentConfirmation from "../childComponets/paymentConfirm";
import PaymentCancel from "../childComponets/paymentCancel";
import Error504 from "../childComponets/err504";
import Error400 from "../childComponets/err400";
import ForgotPassword from "../childComponets/Forgot";
import DevTeam from "../childComponets/devTeam";

const Mrouter = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/login",
                element: <Login/>
            }, 
            {
                path: "/register",
                element:<Register/>
            },
            {
                path: "/profile",
                element:<Profile/>
            },
            {
                path: "/products",
                element:<Page/>
            },
            {
                path: "/support",
                element:<Support/>
            },
            {
                path:"/confirm",
                element: <PaymentConfirmation/>
            },
            {
                path:"/cancel",
                element: <PaymentCancel/>
            },
            {
                path:"/error",
                element: <Error504/>
            },
            
            {
                path:"/forgot",
                element: <ForgotPassword/>
            },
            
            {
                path:"/devteam",
                element: <DevTeam/>
            },
            {
                path:"*",
                element: <Error400/>
            }




        ],
    },
]);

export default Mrouter;
