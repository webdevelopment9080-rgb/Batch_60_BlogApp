
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../Components/AuthContext/AuthContext.jsx";

function AdminDashboard() {

  const { user, logout } = useContext(AuthContext);

  // Sample dashboard data
  const totalUsers = 150;
  const totalBlogs = 85;
  const publishedBlogs = 70;
  const pendingBlogs = 15;

  const recentBlogs = [
    {
      id: 1,
      title: "Getting Started with React",
      author: "Ali",
      status: "Published",
      date: "20 Dec 2026",
    },
    {
      id: 2,
      title: "Understanding Node.js",
      author: "Sara",
      status: "Pending",
      date: "19 Dec 2026",
    },
    {
      id: 3,
      title: "Introduction to MongoDB",
      author: "Ahmed",
      status: "Published",
      date: "18 Dec 2026",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 border-r border-gray-800 hidden md:flex flex-col">

        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold text-white">
            MyBlog
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Admin Dashboard
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">

          <Link
            to="/admin/dashboard"
            className="block px-4 py-3 rounded-lg bg-indigo-600 text-white"
          >
            Dashboard
          </Link>

          <Link
            to="/admin/users"
            className="block px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition"
          >
            Manage Users
          </Link>

          <Link
            to="/admin/blogs"
            className="block px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition"
          >
            Manage Blogs
          </Link>

        </nav>

        {/* Admin Profile and Logout */}
        <div className="p-4 border-t border-gray-800">

          <p className="text-white font-medium mb-3">
            {user?.name || "Admin"}
          </p>

          <button
            onClick={logout}
            className="w-full text-left px-4 py-3 text-red-400 hover:bg-gray-800 rounded-lg transition"
          >
            Logout
          </button>

        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-10">

          <div>
            <h1 className="text-3xl font-bold text-white">
              Admin Dashboard
            </h1>

            <p className="text-gray-400 mt-2">
              Welcome back, {user?.name || "Admin"}!
            </p>
          </div>

          <span className="bg-indigo-500/10 text-indigo-400 px-4 py-2 rounded-lg text-sm font-medium">
            Administrator
          </span>

        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

          {/* Total Users */}
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
            <p className="text-gray-400 text-sm">
              Total Users
            </p>

            <h2 className="text-3xl font-bold text-white mt-3">
              {totalUsers}
            </h2>
          </div>

          {/* Total Blogs */}
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
            <p className="text-gray-400 text-sm">
              Total Blogs
            </p>

            <h2 className="text-3xl font-bold text-white mt-3">
              {totalBlogs}
            </h2>
          </div>

          {/* Published Blogs */}
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
            <p className="text-gray-400 text-sm">
              Published Blogs
            </p>

            <h2 className="text-3xl font-bold text-green-400 mt-3">
              {publishedBlogs}
            </h2>
          </div>

          {/* Pending Blogs */}
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
            <p className="text-gray-400 text-sm">
              Pending Blogs
            </p>

            <h2 className="text-3xl font-bold text-yellow-400 mt-3">
              {pendingBlogs}
            </h2>
          </div>

        </div>

        {/* Recent Blogs Table */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">

          <div className="flex justify-between items-center p-6 border-b border-gray-800">

            <h2 className="text-xl font-semibold text-white">
              Recent Blogs
            </h2>

            <Link
              to="/admin/blogs"
              className="text-indigo-400 hover:text-indigo-300 text-sm"
            >
              View All
            </Link>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-gray-950">

                <tr>
                  <th className="px-6 py-4 text-gray-400 text-sm font-medium">
                    Blog Title
                  </th>

                  <th className="px-6 py-4 text-gray-400 text-sm font-medium">
                    Author
                  </th>

                  <th className="px-6 py-4 text-gray-400 text-sm font-medium">
                    Status
                  </th>

                  <th className="px-6 py-4 text-gray-400 text-sm font-medium">
                    Date
                  </th>
                </tr>

              </thead>

              <tbody>

                {recentBlogs.map((blog) => (

                  <tr
                    key={blog.id}
                    className="border-t border-gray-800 hover:bg-gray-800/50 transition"
                  >

                    <td className="px-6 py-4 text-white text-sm">
                      {blog.title}
                    </td>

                    <td className="px-6 py-4 text-gray-400 text-sm">
                      {blog.author}
                    </td>

                    <td className="px-6 py-4">

                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          blog.status === "Published"
                            ? "bg-green-500/10 text-green-400"
                            : "bg-yellow-500/10 text-yellow-400"
                        }`}
                      >
                        {blog.status}
                      </span>

                    </td>

                    <td className="px-6 py-4 text-gray-400 text-sm">
                      {blog.date}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </main>

    </div>
  );
}

export default AdminDashboard;
