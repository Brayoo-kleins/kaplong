import React from "react";
// import "./App.css";

import principal from "./image/KB1.webp";
import deputy from "./image/OIP (7).webp";
import senior from "./image/OIP (5).webp";

import science from "./image/OIP (2).webp";
import math from "./image/OIP (7).webp";
import languages from "./image/OIP (7).webp";
import humanities from "./image/OIP (5).webp";

const Teachers = () => {
  return (
    <div className="container mt-4">

      {/* TITLE */}
      <h1 className="text-center text-primary mb-4">
        Our Teachers
      </h1>

      {/* INTRO */}
      <section className="row">
        <div className="col-md-6 bg-success p-3">
          <p className="text-dark">
            At Kaplong Boys High School, our teachers are highly qualified,
            dedicated, and passionate about delivering quality education.
            They guide students academically, socially, and morally,
            ensuring every learner achieves their full potential through
            mentorship and support.
          </p>
        </div>

        <div className="col-md-6">
          <img
            src={principal}
            alt="School Leadership"
            className="img-fluid rounded teacher-img"
          />
        </div>
      </section>

      {/* SCHOOL LEADERSHIP */}
      <h2 className="text-primary mt-5 text-center">
        School Leadership
      </h2>

      <div className="row text-center mt-4">

        <div className="col-md-4">
          <div className="card shadow p-2">
            <img src={principal} alt="Principal" className="img-fluid rounded teacher-img" />
            <h4 className="mt-2 text-success">Principal</h4>
            <p>Provides overall leadership and direction for the school.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-2">
            <img src={deputy} alt="Deputy" className="img-fluid rounded teacher-img" />
            <h4 className="mt-2 text-success">Deputy Principal</h4>
            <p>Oversees daily operations and supports administration.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-2">
            <img src={senior} alt="Senior Teacher" className="img-fluid rounded teacher-img" />
            <h4 className="mt-2 text-success">Senior Teacher</h4>
            <p>Coordinates academic programs and student performance.</p>
          </div>
        </div>

      </div>

      {/* DEPARTMENTS */}
      <h2 className="text-primary mt-5 text-center">
        Academic Departments
      </h2>

      <div className="row text-center mt-4">

        <div className="col-md-3">
          <div className="card shadow p-2">
            <img src={science} alt="" className="img-fluid rounded teacher-img" />
            <h5 className="mt-2">Science Department</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow p-2">
            <img src={math} alt="" className="img-fluid rounded teacher-img" />
            <h5 className="mt-2">Mathematics Department</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow p-2">
            <img src={languages} alt="" className="img-fluid rounded teacher-img" />
            <h5 className="mt-2">Languages Department</h5>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow p-2">
            <img src={humanities} alt="" className="img-fluid rounded teacher-img" />
            <h5 className="mt-2">Humanities Department</h5>
          </div>
        </div>

      </div>

      {/* FOOTER */}
      {/* <footer className="text-light bg-dark p-2 text-center mt-5">
        <marquee>
          <h5>Kaplong Boys High School – Excellence in Teaching & Leadership</h5>
        </marquee>
      </footer> */}

    </div>
  );
};

export default Teachers;