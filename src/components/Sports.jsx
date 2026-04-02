import React from "react";
import KB1 from "./image.png";
import dowload from "./image.png";
import { Link } from "react-router-dom";
// import Footer from "./Footer";

const Sports = () => {
  return (
    <div className="container mt-4">

      {/* HERO */}
      <div className="text-center bg-success text-white p-4 rounded">
        <h1>Sports & Games</h1>
        <p>
          Excellence through discipline, teamwork, and physical fitness.
        </p>
      </div>

      {/* INTRO */}
      <div className="row mt-4">

        <div className="col-md-6">
          <img src={KB1} alt="" className="img-fluid rounded sport-img" />
        </div>

        <div className="col-md-6">
          <h2 className="text-primary">Sports at Kaplong Boys</h2>

          <p className="text-dark">
            Sports at Kaplong Boys High School play a major role in shaping disciplined,
            healthy, and focused learners. Students are encouraged to participate actively
            in various games to build both physical and mental strength.
          </p>

          <p className="text-dark">
            Through regular training and competitions, learners develop teamwork,
            leadership skills, and resilience that help them excel both on and off the field.
          </p>

          <Link to="/home" className="btn btn-warning mt-2">
            Back to Home
          </Link>
        </div>

      </div>

      {/* SPORTS TYPES */}
      <h2 className="text-center text-warning mt-5">
        Our Main Sports
      </h2>

      <div className="row mt-4 text-center">

        <div className="col-md-3">
          <img src={dowload} alt="" className="img-fluid rounded sport-img" />
          <h5 className="text-success mt-2">Football</h5>
          <p>
            Builds teamwork, endurance, discipline, and competitive spirit among students.
          </p>
        </div>

        <div className="col-md-3">
          <img src={KB1} alt="" className="img-fluid rounded sport-img" />
          <h5 className="text-success mt-2">Athletics</h5>
          <p>
            Enhances speed, strength, and personal performance in track and field events.
          </p>
        </div>

        <div className="col-md-3">
          <img src={KB1} alt="" className="img-fluid rounded sport-img" />
          <h5 className="text-success mt-2">Volleyball</h5>
          <p>
            Promotes coordination, communication, and strong team cooperation.
          </p>
        </div>

        <div className="col-md-3">
          <img src={KB1} alt="" className="img-fluid rounded sport-img" />
          <h5 className="text-success mt-2">Basketball</h5>
          <p>
            Develops agility, focus, and strategic thinking in fast-paced games.
          </p>
        </div>

      </div>

      {/* BENEFITS */}
      <div className="row mt-5">

        <div className="col-md-6 bg-light p-3 rounded">
          <h3 className="text-success">Benefits of Sports</h3>
          <ul className="text-dark">
            <li>Improves physical fitness and health</li>
            <li>Builds teamwork and leadership skills</li>
            <li>Encourages discipline and focus</li>
            <li>Boosts confidence and mental strength</li>
          </ul>
        </div>

        <div className="col-md-6 bg-light p-3 rounded">
          <h3 className="text-success">School Sports Culture</h3>
          <ul className="text-dark">
            <li>Regular training sessions</li>
            <li>Inter-school competitions</li>
            <li>Talent development programs</li>
            <li>Active student participation</li>
          </ul>
        </div>

      </div>

<footer className="bg-dark text-light mt-5 pt-4">

  <div className="container">

    <div className="row">

      {/* SCHOOL INFO */}
      <div className="col-md-4">
        <h4 className="text-warning">Kaplong Boys High School</h4>
        <p>
          A center of academic excellence, discipline, and holistic development.
          We nurture future leaders through quality education and strong values.
        </p>
      </div>

      {/* QUICK LINKS */}
      <div className="col-md-4">
        <h5 className="text-success">Quick Links</h5>
        <ul className="list-unstyled">
          <li><a href="/" className="text-light text-decoration-none">Home</a></li>
          <li><a href="/academics" className="text-light text-decoration-none">Academics</a></li>
          <li><a href="/students" className="text-light text-decoration-none">Students</a></li>
          <li><a href="/teachers" className="text-light text-decoration-none">Teachers</a></li>
          <li><a href="/sports" className="text-light text-decoration-none">Sports</a></li>
        </ul>
      </div>

      {/* CONTACT INFO */}
      <div className="col-md-4">
        <h5 className="text-primary">Contact Info</h5>
        <p>Email: info@kaplongboys.ac.ke</p>
        <p>Phone: +254 700 000 000</p>
        <p>Location: Bomet County, Kenya</p>
      </div>

    </div>

    <hr className="bg-light" />

    <div className="text-center pb-3">
      <p className="mb-0">
        © {new Date().getFullYear()} Kaplong Boys High School | All Rights Reserved
      </p>
      <small className="text-muted">
        Built with dedication for excellence in education
      </small>
    </div>

  </div>
</footer>
    </div>
  );
};

export default Sports;