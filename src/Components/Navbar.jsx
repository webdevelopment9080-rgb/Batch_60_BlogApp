
import { useContext, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { AuthContext } from "./AuthContext/AuthContext";

function Navbar() {


  const {user, login, logout} = useContext(AuthContext)
  const [menuOpen, setMenuOpen] = useState(false);

  const [] = useState()
console.log(user, "______________________________________________")
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" },
    { name: "Create Blog", path: "/create-blogs" },
  ];

  const linkStyle = ({ isActive }) =>
    `block px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
      isActive
        ? "text-white bg-gray-800"
        : "text-gray-400 hover:text-white hover:bg-gray-800"
    }`;

 return (
    <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-white">
          MyBlog
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">

          <Link
            to="/"
            className="text-gray-300 hover:text-white"
          >
            Home
          </Link>
         
           <Link
           to="/blogs"
           className="text-gray-300 hover:text-white"
           >
            Blogs
          </Link>

         
         { user ?

           <Link
           to="/create-blogs"
           className="text-gray-300 hover:text-white"
           >
            Add Blog
          </Link>

          :""
          }
         
        

       

          {user ? (
            <>
              <span className="text-indigo-400">
                Welcome, {user.email}
              </span>



              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-300 hover:text-white"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
              >
                Register
              </Link>
            </>
          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;
