
import { useContext } from "react";
import { BlogContext } from "../BlogContext/BlogContext";
import { Link, useNavigate } from "react-router-dom";

function BlogList() {

  const { blogs, loading, error, deleteBlog } = useContext(BlogContext);

  const navigate = useNavigate()




  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <p className="text-lg text-gray-300 animate-pulse">
          Loading blogs...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <p className="text-red-400 text-lg">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 px-6 py-12">

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            All Blogs
          </h1>

          <p className="text-gray-400">
            Explore our latest articles and stories.
          </p>
        </div>

        {/* Blog List */}
        {blogs.length === 0 ? (

          <div className="text-center py-20 bg-gray-900 rounded-xl border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-2">
              No blogs available
            </h2>

            <p className="text-gray-400">
              Check back later for new articles.
            </p>
          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {blogs.map((blog) => (

              <div
                key={blog.id}
                className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-600 hover:-translate-y-1 transition duration-300"
              >

                {/* Blog Image */}
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-52 object-cover"
                />

                {/* Blog Content */}
                <div className="p-6">

                  <h2 className="text-xl font-semibold text-white mb-3 line-clamp-2">
                    {blog.title}
                  </h2>

                  <p className="text-gray-400 text-sm leading-6 mb-5 line-clamp-3">
                    {blog.description}
                  </p>

                  {/* Author */}
                  <div className="border-t border-gray-800 pt-4">
                    <p className="text-sm text-gray-500">
                      Written by
                    </p>

                    <p className="text-sm font-medium text-indigo-400 mt-1">
                      {blog.author}
                    </p>

                  <button
  onClick={() => deleteBlog(blog.id)}
  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition duration-300 shadow-md hover:shadow-red-900/30 active:scale-95"
>
  Delete
</button>

                  <Link
  to={`/blogs/${blog.id}`}
  className="inline-block mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition duration-300"
>
  Go to Blog
</Link>

<button
  onClick={() => navigate(`/update-blog/${blog.id}`)}
  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition duration-300 shadow-md hover:shadow-indigo-900/30 active:scale-95"
>
  Update
</button>
                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default BlogList;
