import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import Error from "../Pages/Error/Error";
import Layout from "../Layout/Layout";
import AllApps from "../Pages/AllApps/AllApps";
import AppsDetails from "../Pages/AppsDetails/AppsDetails";
import InstallList from "../Pages/InstallList/InstallList";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    errorElement: <Error></Error>,
    hydrateFallbackElement: <p>Loading...</p>,
    children:[
      {
        index: true,
        path:"/",
        Component: Home,
        
      },
      {
        path:'/AllApps',
        Component: AllApps
      },
      {
        path:'/AllApps/:id',
        Component: AppsDetails
      },
      {
        path:'/InstallList',
        Component: InstallList
      }
    ]
  },
]);