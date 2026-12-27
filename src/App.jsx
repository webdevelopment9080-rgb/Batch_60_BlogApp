import { useRoutes } from "react-router-dom";

import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Navbar from "./Components/Navbar";
import Login from "./Components/Login";
import Register from "./Components/Register";
import BlogList from "./Components/Blogs/BlogList";
import BlogDetails from "./Components/Blogs/BlogDetails";
import AddBlog from "./Components/Blogs/AddBlog";
import NotFound from "./Components/NotFound";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import UpdateBlog from "./Components/Blogs/UpdateBlog";


function App() {

  const routes = [
    {
      path: "/",
      element: <Home />
    },
    {
      path: "/login",
      element: <Login />
    },
    {
      path: "/register",
      element: <Register />
    },
    {
      path: "/about",
      element: <About />
    },
    {
      path:"/blogs",
      element:<BlogList></BlogList>

    },
{
      path:"/blogs/:id",
      element:<BlogDetails></BlogDetails>

},
{
    path:"/create-blogs",
    element: <AddBlog></AddBlog>

},
{
  path: "/update-blog/:id",
  element: <UpdateBlog />
},
{
  path:"/user-dashboard",
  element:<UserDashboard></UserDashboard>
},
{
  path:"/admin-dashboard",
  element:<AdminDashboard></AdminDashboard>
},
    {
      path: "/contact",
      element: <Contact />
    },

    {
      path:"*",
      element:<NotFound></NotFound>
    }
  ];

  const routing = useRoutes(routes);

  return (
    <>
      <Navbar />
      {routing}
    </>
  );
}

export default App;