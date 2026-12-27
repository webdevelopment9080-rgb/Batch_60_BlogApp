
import { useState, useContext } from "react";
import { BlogContext } from "../BlogContext/BlogContext";

function AddBlog() {

  const { addBlog } = useContext(BlogContext);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    author: "",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBlog = addBlog(formData);

    if (newBlog) {
      alert("Blog added successfully!");

      setFormData({
        title: "",
        description: "",
        author: "",
        image: "",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 px-4 py-12">

      <div className="max-w-2xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Add New Blog
          </h1>

          <p className="text-gray-400">
            Share your thoughts and stories with the world.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 border border-gray-800 rounded-xl p-6 md:p-8 space-y-6"
        >

          {/* Blog Title */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Blog Title
            </label>

            <input
              type="text"
              name="title"
              placeholder="Enter blog title"
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Blog Description
            </label>

            <textarea
              name="description"
              placeholder="Write your blog description..."
              rows="5"
              value={formData.description}
              onChange={handleChange}
              className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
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
              placeholder="Enter author name"
              value={formData.author}
              onChange={handleChange}
              className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Image URL
            </label>

            <input
              type="text"
              name="image"
              placeholder="Paste blog image URL"
              value={formData.image}
              onChange={handleChange}
              className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Add Blog
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddBlog;
