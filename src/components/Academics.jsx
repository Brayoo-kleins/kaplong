import React from "react";
import science from "./image/image.png"
import lang from "./image/download (1).webp"
import humanities from "./image/download (2).webp"

const Academics = () => {
  return (
    <div className="container mt-4">

      {/* Page Title */}
      <h1 className="text-center text-primary mb-4">
        Academics
      </h1>

      {/* Intro Section */}
      <div className="mb-4">
        <p className="text-dark">
          Kaplong Boys High School is committed to academic excellence and holistic education.
          We provide a strong foundation that prepares students for university, careers, and life.
        </p>
      </div>

      {/* Subjects Section */}

      <h2 className="text-success">Subjects Offered</h2>
      <div className="row">

        <div className="col-md-4">
          <h3 className="text-info">Sciences</h3>
          <img src={science} alt="" height="180px" width="220px"/>
          <p>
            We offer subjects such as Mathematics, Physics, Chemistry, and Biology to build strong analytical skills.
          </p>
        </div>

        <div className="col-md-4">
          <h3 className="text-info">Languages</h3>
          <img src={lang} alt="" />
          <p>
            English, Kiswahili, and other languages help students improve communication and global understanding.
          </p>
        </div>

        <div className="col-md-4">
          <h3 className="text-info">Humanities</h3>
          <img src={humanities} alt="" />
          <p>
            History, Geography, and Religious Studies help learners understand society and cultural development.
          </p>
        </div>

      </div>

      {/* Performance Section */}
      <div className="mt-5">
        <h2 className="text-success">Academic Performance</h2>
        <p>
          The school continues to record strong academic performance, driven by dedicated teachers, disciplined learners, and a culture of excellence in national examinations
        </p>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-4">
        <p className="text-dark">
          This is reflected in consistent improvement in KCSE results and strong performance across key subjects such as Mathematics, Sciences, and Languages.
        </p>

        
      </div>

       {/* <footer className="text-light bg-dark p-2 text-center">
          <marquee>
            <h5>School Motto: Only The Best</h5>
          </marquee> 
        </footer> */}

    </div>
  );
};

export default Academics;