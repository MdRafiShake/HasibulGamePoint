import { createBrowserRouter } from "react-router"; // use react-router-dom
import App from "../App.jsx";
import Dashboard from "../dashboard/Dashboard.jsx";
import  Login from "../dashboard/adminlogin.jsx"
import Error400 from "../err400.jsx";

const Mrouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true, // default child route
        element: <Login />
      },
      {
        path: "/admin/dashboard", // catch-all route
        element: <Dashboard/>
      },
      {
        path: "*", // catch-all route
        element: <Error400 />
      }
    ]
  }
]);

export default Mrouter;
