import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AboutMe from './pages/AboutMe';
import Navbar from './pages/Navbar';
import Products from './pages/Products';
import HomeOffers from './pages/HomeOffers';
import Footer from './pages/Footer';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Contact from './pages/Contact';
import AdminLogin from './admin/AdminLogin';
import Dashboard from './admin/Dashboard';
import AddProduct from './admin/AddProduct';



function App() {
  return (
    <Router>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
              <HomeOffers />
              <Footer />
            </>
          }
        />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/add" element={<AddProduct />} />
      </Routes>


    </Router>
  );
}

export default App;
