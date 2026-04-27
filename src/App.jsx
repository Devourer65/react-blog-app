import Header from "./components/layout/Header";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import BlogPostsPage from "./pages/BlogPostsPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import HomeLanding from "./pages/HomeLanding";

export default function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomeLanding />} />
            <Route path="/login" element={<LoginPage />} />

            <Route path="/posts" element={<BlogPostsPage />} />
            <Route path="/post/:id" element={<IndividualPostPage />} />

            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}