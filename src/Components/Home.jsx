
import { useContext } from "react";
import { Link } from "react-router-dom";
import { BlogContext } from "./BlogContext/BlogContext";

function Home() {

 const {blogs} = useContext(BlogContext)

  const latestBlogs = [
    {
      id: 4,
      title: "Why Every Developer Should Learn Git",
      description: "Understand version control and collaborate effectively with other developers.",
      author: "Usman Ali",
      category: "Development",
    },
    {
      id: 5,
      title: "The Future of Artificial Intelligence",
      description: "Explore how AI is changing the world of technology.",
      author: "Fatima Noor",
      category: "Technology",
    },
    {
      id: 6,
      title: "Tips for Becoming a Better Programmer",
      description: "Simple habits that can help you become a better developer.",
      author: "Hassan Ahmed",
      category: "Programming",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950">

      {/* Hero Section */}
      <section className="px-6 py-24 md:py-32">

        <div className="max-w-7xl mx-auto text-center">

          <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">
            Welcome to MyBlog
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-white mt-6 leading-tight">
            Ideas, Stories & 
            <span className="text-indigo-500"> Inspiration</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-6 leading-8">
            Explore interesting articles, learn new things, and discover
            fresh ideas from writers around the world.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">

            <Link
              to="/blogs"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-3 rounded-lg font-medium transition"
            >
              Explore Blogs
            </Link>

            <Link
              to="/register"
              className="border border-gray-700 hover:bg-gray-800 text-white px-7 py-3 rounded-lg font-medium transition"
            >
              Start Writing
            </Link>

          </div>

        </div>

      </section>

      {/* Featured Blogs */}
      <section className="px-6 py-16 bg-gray-900/40">

        <div className="max-w-7xl mx-auto">

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-white">
               Blogs
            </h2>

            <p className="text-gray-400 mt-2">
              Handpicked articles worth reading.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {blogs.map((blog) => (

              <div
                key={blog.id}
                className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-600 hover:-translate-y-1 transition duration-300"
              >

                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-52 object-cover"
                />

                <div className="p-6">

                  <span className="text-indigo-400 text-xs font-semibold uppercase">
                    {blog.category}
                  </span>

                  <h3 className="text-xl font-semibold text-white mt-3 mb-3">
                    {blog.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-6 mb-5">
                    {blog.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-gray-800 pt-4">

                    <span className="text-sm text-gray-400">
                      By {blog.author}
                    </span>

                    <Link
                      to={`/blogs/${blog.id}`}
                      className="text-indigo-400 hover:text-indigo-300 text-sm font-medium"
                    >
                      Read More →
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Latest Blogs */}
      {/* <section className="px-6 py-20">

        <div className="max-w-7xl mx-auto">

          <div className="flex justify-between items-center mb-10">

            <div>
              <h2 className="text-3xl font-bold text-white">
                Latest Articles
              </h2>

              <p className="text-gray-400 mt-2">
                Discover what's new on our blog.
              </p>
            </div>

            <Link
              to="/blogs"
              className="text-indigo-400 hover:text-indigo-300 text-sm font-medium"
            >
              View All →
            </Link>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {latestBlogs.map((blog) => (

              <div
                key={blog.id}
                className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-indigo-500/50 transition"
              >

                <span className="text-xs text-indigo-400 font-semibold uppercase">
                  {blog.category}
                </span>

                <h3 className="text-xl font-semibold text-white mt-4 mb-3">
                  {blog.title}
                </h3>

                <p className="text-gray-400 text-sm leading-6 mb-6">
                  {blog.description}
                </p>

                <div className="flex justify-between items-center">

                  <span className="text-sm text-gray-500">
                    By {blog.author}
                  </span>

                  <Link
                    to={`/blogs/${blog.id}`}
                    className="text-indigo-400 hover:text-indigo-300 text-sm"
                  >
                    Read More →
                  </Link>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section> */}

      {/* Call To Action */}
      <section className="px-6 py-20 bg-indigo-600">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Have Something to Share?
          </h2>

          <p className="text-indigo-100 mt-4 leading-7">
            Join our community and share your knowledge, experiences,
            and ideas with readers.
          </p>

          <Link
            to="/register"
            className="inline-block mt-8 bg-white text-indigo-700 hover:bg-gray-100 px-7 py-3 rounded-lg font-semibold transition"
          >
            Create Your Account
          </Link>

        </div>

      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 px-6 py-8">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

          <h2 className="text-xl font-bold text-white">
            MyBlog
          </h2>

          <p className="text-gray-500 text-sm text-center">
            © 2026 MyBlog. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-400">

            <Link to="/" className="hover:text-white">
              Home
            </Link>

            <Link to="/blogs" className="hover:text-white">
              Blogs
            </Link>

            <Link to="/about" className="hover:text-white">
              About
            </Link>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default Home;
