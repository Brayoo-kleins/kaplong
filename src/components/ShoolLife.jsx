import React from 'react'
import KB1 from './image.png'
import dowload from './image.png'
import { Link } from 'react-router-dom'
import Footer from './Footer'

const SchoolLife = () => {
  return (
    <div className="container mt-4">

      {/* HEADER */}
      <h1 className="text-center text-primary">
        School Life at Kaplong Boys High School
      </h1>

      <p className="text-center text-dark mt-2">
        A vibrant journey of learning, growth, discipline, and excellence.
      </p>

      {/* INTRO SECTION */}
      <div className="row mt-4">

        <div className="col-md-6">
          <img src={KB1} alt="" className="img-fluid rounded" />
        </div>

        <div className="col-md-6">
          <h3 className="text-success">A Balanced School Experience</h3>

          <p className="text-dark">
            School life at Kaplong Boys High School is designed to shape students
            into responsible, disciplined, and successful individuals. We combine
            academics, sports, leadership, and moral guidance to ensure holistic growth.
          </p>

          <p className="text-dark">
            Every student is given equal opportunity to explore their talents,
            build confidence, and prepare for future success in a supportive environment.
          </p>

          <Link to="/" className="btn btn-warning">
            Back to Home
          </Link>
        </div>

      </div>

      {/* LIFE AREAS */}
      <h2 className="text-center text-warning mt-5">
        Life at School
      </h2>

      <div className="row mt-4 text-center">

        {/* Academics */}
        <div className="col-md-3">
          <img src={dowload} alt="" className="img-fluid rounded" />
          <h5 className="text-success mt-2">Academics</h5>
          <p className="text-dark">
            Focused learning environment that promotes excellence and discipline in studies.
          </p>
        </div>

        {/* Sports */}
        <div className="col-md-3">
          <img src={KB1} alt="" className="img-fluid rounded" />
          <h5 className="text-success mt-2">Sports</h5>
          <p className="text-dark">
            Football, athletics, and games build teamwork, fitness, and leadership.
          </p>
        </div>

        {/* Clubs */}
        <div className="col-md-3">
          <img src={KB1} alt="" className="img-fluid rounded" />
          <h5 className="text-success mt-2">Clubs</h5>
          <p className="text-dark">
            Debate, science, and leadership clubs develop creativity and confidence.
          </p>
        </div>

        {/* Discipline */}
        <div className="col-md-3">
          <img src={KB1} alt="" className="img-fluid rounded" />
          <h5 className="text-success mt-2">Discipline</h5>
          <p className="text-dark">
            Strong discipline and values prepare students for responsible leadership.
          </p>
        </div>

      </div>

      {/* SECOND SECTION */}
      <div className="row mt-5">

        <div className="col-md-6">
          <h3 className="text-primary">Student Growth</h3>
          <p className="text-dark">
            Students are guided to grow academically, socially, and morally.
            The school environment encourages responsibility, teamwork, and excellence.
          </p>
        </div>

        <div className="col-md-6">
          <h3 className="text-primary">Opportunities & Talent</h3>
          <p className="text-dark">
            Through clubs, sports, and leadership programs, students discover
            their talents and build skills for future success.
          </p>
        </div>

      </div>

      {/* FOOTER */}
      <Footer />

    </div>
  )
}

export default SchoolLife