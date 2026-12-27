
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../Components/AuthContext/AuthContext.jsx";

function UserDashboard() {

  const { user, logout } = useContext(AuthContext);

  // Sample dashboard data
  const totalBlogs = 12;
  const publishedBlogs = 9;
  const draftBlogs = 3;

  const recentBlogs = [
    {
      id: 1,
      title: "Getting Started with React",
      status: "Published",
      date: "20 Dec 2026",
    },
    {
      id: 2,
      title: "Understanding JavaScript",
      status: "Published",
      date: "18 Dec 2026",
    },
    {
      id: 3,
      title: "Learning Tailwind CSS",
      status: "Draft",
      date: "15 Dec 2026",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 border-r border-gray-800 hidden md:flex flex-col">

        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold text-white">
            MyBlog
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            User Dashboard
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">

          <Link
            to="/user/dashboard"
            className="block px-4 py-3 rounded-lg bg-indigo-600 text-white"
          >
            Dashboard
          </Link>

          <Link
            to="/user/blogs"
            className="block px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition"
          >
            My Blogs
          </Link>

          <Link
            to="/user/add-blog"
            className="block px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition"
          >
            Create Blog
          </Link>

          <Link
            to="/user/profile"
            className="block px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition"
          >
            My Profile
          </Link>

        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-800">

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
              Dashboard
            </h1>

            <p className="text-gray-400 mt-2">
              Welcome back, {user?.name || "User"}!
            </p>
          </div>

          <Link
            to="/user/add-blog"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg transition text-center"
          >
            + Create New Blog
          </Link>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">

          {/* Total Blogs */}
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
            <p className="text-gray-400 text-sm">
              Total Blogs
            </p>

            <h2 className="text-3xl font-bold text-white mt-3">
              {totalBlogs}
            </h2>
          </div>

          {/* Published */}
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
            <p className="text-gray-400 text-sm">
              Published Blogs
            </p>

            <h2 className="text-3xl font-bold text-green-400 mt-3">
              {publishedBlogs}
            </h2>
          </div>

          {/* Drafts */}
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
            <p className="text-gray-400 text-sm">
              Draft Blogs
            </p>

            <h2 className="text-3xl font-bold text-yellow-400 mt-3">
              {draftBlogs}
            </h2>
          </div>

        </div>

        {/* Recent Blogs */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">

          <div className="flex justify-between items-center p-6 border-b border-gray-800">

            <h2 className="text-xl font-semibold text-white">
              Recent Blogs
            </h2>

            <Link
              to="/user/blogs"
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

export default UserDashboard;
