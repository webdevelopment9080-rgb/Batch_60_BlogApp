
import { useState, useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BlogContext } from "../BlogContext/BlogContext";

function UpdateBlog() {

  const { id } = useParams();
  const navigate = useNavigate();

  const { blogs, updateBlog } = useContext(BlogContext);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    author: "",
    image: "",
  });

  const [loading, setLoading] = useState(true);

  // Find existing blog
  useEffect(() => {

    const existingBlog = blogs.find(
      (blog) => String(blog.id) === String(id)
    );

    if (existingBlog) {
      setFormData({
        title: existingBlog.title || "",
        description: existingBlog.description || "",
        author: existingBlog.author || "",
        image: existingBlog.image || "",
      });
    }

    setLoading(false);

  }, [blogs, id]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.description ||
      !formData.author ||
      !formData.image
    ) {
      alert("Please fill in all fields.");
      return;
    }

    updateBlog(id, formData);

    alert("Blog updated successfully!");

    navigate("/blogs");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  const blogExists = blogs.some(
    (blog) => String(blog.id) === String(id)
  );

  if (!blogExists) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-white gap-4">
        <h2 className="text-2xl font-bold">Blog Not Found</h2>

        <button
          onClick={() => navigate("/blogs")}
          className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-lg transition"
        >
          Back to Blogs
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 px-4 py-12">

      <div className="max-w-2xl mx-auto">

        {/* Heading */}
        <div className="mb-8">

          <h1 className="text-3xl font-bold text-white mb-2">
            Update Blog
          </h1>

          <p className="text-gray-400">
            Make changes to your blog and save your updates.
          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 border border-gray-800 rounded-xl p-6 md:p-8 space-y-6"
        >

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Blog Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter blog title"
              className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Blog Description
            </label>

            <textarea
              name="description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write your blog description..."
              className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
            />
          </div>

          {/* Author */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Author Name
            </label>

            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Enter author name"
              className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Image URL
            </label>

            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Paste blog image URL"
              className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">

            <button
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-300 active:scale-95"
            >
              Update Blog
            </button>

            <button
              type="button"
              onClick={() => navigate("/blogs")}
              className="px-6 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default UpdateBlog;
