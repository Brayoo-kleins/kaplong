import React from "react";
import KB1 from "./image.png";
import dowload from "./image.png";
import { Link } from "react-router-dom";

const Boarding = () => {
  return (
    <div className="container mt-4">

      {/* HEADER */}
      <div className="text-center bg-success text-white p-4 rounded">
        <h1>Boarding Life</h1>
        <p>
          Safe, disciplined, and supportive dormitory life for all students.
        </p>
      </div>

      {/* INTRO */}
      <div className="row mt-4">

        <div className="col-md-6">
          <img src={KB1} alt="" className="img-fluid rounded" />
        </div>

        <div className="col-md-6">
          <h2 className="text-primary">Life in the Dormitories</h2>

          <p className="text-dark">
            Boarding life at Kaplong Boys High School provides students with a
            structured environment that promotes discipline, responsibility,
            and academic focus.
          </p>

          <p className="text-dark">
            Students live in well-organized dormitories that encourage unity,
            teamwork, and personal growth while ensuring comfort and safety.
          </p>

          <Link to="/" className="btn btn-warning">
            Back to Home
          </Link>
        </div>

      </div>

      {/* DORMITORIES SECTION */}
      <h2 className="text-center text-warning mt-5">
        Our Dormitories
      </h2>

      <div className="row mt-4 text-center">

        {/* KILIMANJARO */}
        <div className="col-md-4">
          <div className="card shadow p-2">
            <img src={KB1} alt="Kilimanjaro" className="img-fluid rounded dorm-img" />
            <h4 className="text-success mt-2">Kilimanjaro</h4>
            <p>
              A strong dormitory known for discipline, order, and academic excellence.
            </p>
          </div>
        </div>

        {/* SAMOEI */}
        <div className="col-md-4">
          <div className="card shadow p-2">
            <img src={dowload} alt="Samoei" className="img-fluid rounded dorm-img" />
            <h4 className="text-success mt-2">Samoei</h4>
            <p>
              Famous for unity, cleanliness, teamwork, and strong student support.
            </p>
          </div>
        </div>

        {/* CHAMPIONS */}
        <div className="col-md-4">
          <div className="card shadow p-2">
            <img src={KB1} alt="Champions" className="img-fluid rounded dorm-img" />
            <h4 className="text-success mt-2">Champions</h4>
            <p>
              A competitive dorm that promotes leadership, sports, and excellence.
            </p>
          </div>
        </div>

      </div>

      {/* DAILY ROUTINE */}
      <h2 className="text-center text-primary mt-5">
        Daily Routine
      </h2>

      <div className="row text-center mt-3">

        <div className="col-md-3">
          <h5 className="text-success">Morning</h5>
          <p>Wake up, cleaning, and morning preparation.</p>
        </div>

        <div className="col-md-3">
          <h5 className="text-success">Classes</h5>
          <p>Academic sessions run during the day.</p>
        </div>

        <div className="col-md-3">
          <h5 className="text-success">Evening Prep</h5>
          <p>Supervised study for academic improvement.</p>
        </div>

        <div className="col-md-3">
          <h5 className="text-success">Night</h5>
          <p>Rest time starts for proper recovery.</p>
        </div>

      </div>

      {/* VALUES & RULES */}
      <div className="row mt-5">

        <div className="col-md-6 bg-light p-4 rounded">
          <h3 className="text-success">Boarding Values</h3>
          <ul className="text-dark">
            <li>Discipline and responsibility</li>
            <li>Respect and unity</li>
            <li>Cleanliness and order</li>
            <li>Hard work and focus</li>
          </ul>
        </div>

        <div className="col-md-6 bg-light p-4 rounded">
          <h3 className="text-success">Dorm Rules</h3>
          <ul className="text-dark">
            <li>Maintain silence during study hours</li>
            <li>Follow lights-out schedule</li>
            <li>Respect prefects and staff</li>
            <li>No illegal items allowed</li>
          </ul>
        </div>

      </div>

      {/* SAFETY SECTION */}
      <h2 className="text-center text-warning mt-5">
        Safety & Welfare
      </h2>

      <div className="row text-center mt-3">

        <div className="col-md-4">
          <p>Medical care is always available for students.</p>
        </div>

        <div className="col-md-4">
          <p>Security ensures a safe learning environment.</p>
        </div>

        <div className="col-md-4">
          <p>Counseling services support student wellbeing.</p>
        </div>

      </div>

      {/* FOOTER BUTTON */}
      <div className="text-center mt-4">
        <Link to="/home" className="btn btn-warning">
          Back to Home
        </Link>
      </div>

    </div>
  );
};

export default Boarding;