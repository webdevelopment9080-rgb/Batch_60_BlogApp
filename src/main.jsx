
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { BlogProvider } from "./Components/BlogContext/BlogContext.jsx";

import "./index.css";
import { AuthProvider } from "./Components/AuthContext/AuthContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <AuthProvider>

    <BlogProvider>
      <App />
    </BlogProvider>

    
  </AuthProvider>
  </BrowserRouter>
);
