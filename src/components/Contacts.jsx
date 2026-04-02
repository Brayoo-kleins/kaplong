import React from "react";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <div className="container mt-4">

      {/* HEADER */}
      <div className="text-center bg-primary text-white p-4 rounded">
        <h1>Contact Us</h1>
        <p>
          We are always ready to hear from students, parents, and visitors.
        </p>
      </div>

      {/* CONTACT INFO */}
      <div className="row mt-4">

        <div className="col-md-4 bg-light p-3 rounded">
          <h4 className="text-success"> Location</h4>
          <p>Bomet County, Kenya</p>

          <h4 className="text-success"> Phone</h4>
          <p>+254 700 000 000</p>

          <h4 className="text-success"> Email</h4>
          <p>info@kaplongboys.ac.ke</p>
        </div>

        {/* CONTACT FORM */}
        <div className="col-md-8">

          <h3 className="text-primary">Send Us a Message</h3>

          <form className="mt-3">

            <input
              type="text"
              className="form-control mb-2"
              placeholder="Your Name"
            />

            <input
              type="email"
              className="form-control mb-2"
              placeholder="Your Email"
            />

            <input
              type="text"
              className="form-control mb-2"
              placeholder="Subject"
            />

            <textarea
              className="form-control mb-2"
              rows="5"
              placeholder="Your Message"
            ></textarea>

            <button className="btn btn-success w-100">
              Send Message
            </button>

          </form>
        </div>

      </div>

      {/* MAP / LOCATION SECTION */}
      <div className="mt-5 text-center">

        <h3 className="text-warning">Our Location</h3>

        <div className="bg-dark text-light p-5 rounded mt-3">
          <h4>Kaplong Boys High School</h4>
          <p>Bomet County, Kenya</p>
          <p>
            (Map section placeholder — you can later add Google Maps embed here)
          </p>
        </div>

      </div>

      {/* EXTRA INFO */}
      <div className="row mt-5 text-center">

        <div className="col-md-4">
          <h5 className="text-success">Admissions</h5>
          <p>Contact us for admission inquiries and requirements.</p>
        </div>

        <div className="col-md-4">
          <h5 className="text-success">Support</h5>
          <p>We are available for student and parent support services.</p>
        </div>

        <div className="col-md-4">
          <h5 className="text-success">Feedback</h5>
          <p>Your feedback helps us improve our school services.</p>
        </div>

      </div>

      {/* BACK BUTTON */}
      <div className="text-center mt-4">
        <Link to="/" className="btn btn-warning">
          Back to Home
        </Link>
      </div>

    </div>
  );
};

export default Contact;