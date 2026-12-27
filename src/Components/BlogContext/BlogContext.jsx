
import { createContext, useState, useEffect } from "react";

// Create Context
export const BlogContext = createContext();

// Create Provider
export const BlogProvider = ({ children }) => {

  // Get blogs from LocalStorage
  const [blogs, setBlogs] = useState(() => {
    try {
      const savedBlogs = localStorage.getItem("blogs");

      return savedBlogs ? JSON.parse(savedBlogs) : [];
    } catch (error) {
      return [];
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Save blogs to LocalStorage whenever blogs change
  useEffect(() => {
    localStorage.setItem("blogs", JSON.stringify(blogs));
  }, [blogs]);


  // 1. Add Blog
  const addBlog = ({title, description, author, image}) => {
    try {
      setError("");

      const newBlog = {
        id: Date.now(),
        title,
        description,
        author,
        image,
        createdAt: new Date().toISOString(),
      };

      setBlogs((prevBlogs) => [...prevBlogs, newBlog]);
    
      return newBlog;

    } catch (err) {
      setError("Failed to add blog.");
      return null;
    }
  };


  // 2. Get All Blogs
  const getAllBlogs = () => {
    try {
      setLoading(true);
      setError("");

      return blogs;

    } catch (err) {
      setError("Failed to fetch blogs.");
      return [];

    } finally {
      setLoading(false);
    }
  };


  // 3. Get Single Blog
  const getSingleBlog = (id) => {
    try {
      setError("");

      const blog = blogs.find(
        (item) => item.id === Number(id)
      );

      if (!blog) {
        setError("Blog not found.");
        return null;
      }

      return blog;

    } catch (err) {
      setError("Failed to fetch blog.");
      return null;
    }
  };


  // 4. Update Blog
  const updateBlog = (id, updatedData) => {
    try {
      setError("");

      const blogExists = blogs.some(
        (item) => item.id === Number(id)
      );

      if (!blogExists) {
        setError("Blog not found.");
        return false;
      }

      setBlogs((prevBlogs) =>
        prevBlogs.map((item) =>
          item.id === Number(id)
            ? { ...item, ...updatedData }
            : item
        )
      );

      return true;

    } catch (err) {
      setError("Failed to update blog.");
      return false;
    }
  };


  // 5. Delete Blog
  const deleteBlog = (id) => {
    try {
      setError("");

      const blogExists = blogs.some(
        (item) => item.id === Number(id)
      );

      if (!blogExists) {
        setError("Blog not found.");
        return false;
      }

      setBlogs((prevBlogs) =>
        prevBlogs.filter(
          (item) => item.id !== Number(id)
        )
      );

      return true;

    } catch (err) {
      setError("Failed to delete blog.");
      return false;
    }
  };


  return (
    <BlogContext.Provider
      value={{
        blogs,
        loading,
        error,
        addBlog,
        getAllBlogs,
        getSingleBlog,
        updateBlog,
        deleteBlog,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
};
