import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BlogContext } from "../BlogContext/BlogContext";

function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { getSingleBlog, error } = useContext(BlogContext);

  const blog = getSingleBlog(id);

  if (!blog) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-3">
          Blog Not Found
        </h2>

        <p className="text-gray-400 mb-5">
          {error || "The blog you are looking for does not exist."}
        </p>

        <button
          onClick={() => navigate("/blogs")}
          className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
        >
          Back to Blogs
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-12">
      <div className="max-w-3xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate("/blogs")}
          className="text-blue-400 hover:text-blue-300 mb-8"
        >
          ← Back to Blogs
        </button>

        {/* Blog Image */}
        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-80 object-cover rounded-xl mb-8"
          />
        )}

        {/* Blog Title */}
        <h1 className="text-4xl font-bold mb-4">
          {blog.title}
        </h1>

        {/* Blog Author */}
        <p className="text-gray-400 mb-6">
          Written by <span className="text-blue-400">{blog.author}</span>
        </p>

        {/* Blog Description */}
        <div className="text-gray-300 leading-8 text-lg">
          {blog.description}
        </div>

      </div>
    </div>
  );
}

export default BlogDetails;