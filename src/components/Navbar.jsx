import React from 'react';
import { Link } from 'react-router-dom';
import logo from './logo.webp'

function Navbar() {
  return (
    <section className="row">
      <div className="col-md-12">
        <nav className="navbar navbar-expand-md navbar-light bg-primary">
          
          <Link to="/" className="navbar-brand">
           
            <b>The Borders</b>
          </Link>
            <img src={logo} alt="" height="60px" /> 

          {/* collapsable button */}
          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#navbarcollapse"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarcollapse">
            <div className="navbar-nav">
              <Link to="/home" className="nav-link">Home</Link>
              
              <Link to="/about" className="nav-link">About us</Link>
              {/* <Link to="/signin" className="nav-link">Signin</Link> */}
              <Link to="/signup" className="nav-link">Signup</Link>
              <Link to="/bording" className="nav-link">Bording</Link>
              <Link to="/sports" className="nav-link">Sports</Link>
              <Link to="/contacts" className="nav-link">Contact us</Link>
              <Link to="/addproducts" className="nav-link">Add notices</Link>
              <Link to="/gallery" className="nav-link">Gallery</Link>
              <a href="/signin" className="btn btn-danger">   Admin Login </a>


            </div>
          </div>

        </nav>
      </div>
    </section>
  );
}

export default Navbar;