import React from "react";
import sports from "./image/OIP (3).webp";
import clubs from "./image/th.webp";
import classlife from "./image/OIP (1).webp";

const Students = () => {
  return (
    <div className="container mt-4">

      {/* Page Title */}
      <h1 className="text-center text-primary mb-4">
        Students Life
      </h1>

      <section className="row">
      <div className="text-start col-md-6 bg-success">
        <p className="text-dark">
          At Kaplong Boys High School, students are nurtured to grow academically,
          socially, and morally. The school provides a disciplined and supportive
          environment that helps learners achieve excellence in all areas of life.
          Apart from that, students actively participate in a variety of co-curricular activities that help build teamwork, leadership, and confidence. From sports competitions to academic clubs and community service, learners are encouraged to explore their talents and develop essential life skills beyond the classroom.
        </p>
      </div>

      <div>

      </div>
      </section>
      {/* Student Life Sections */}
      <h2 className="text-primary">School life</h2>

      <div className="row">

        {/* Academics */}
        <div className="col-md-4 text-white bg-dark">
          <h3 className="text-info">Students Progress</h3>
          <img src={classlife} alt="" height="200px" width="350px"/>
          <p>
            Student progress is continuously monitored to ensure academic excellence and personal growth wich reflects the institution’s commitment to excellence. Through regular assessments, mentorship, and guidance from dedicated mentors, learners are supported in achieving their full potential. 
          </p>
        </div>

        {/* Sports   */}
        <div className="col-md-4 text-white bg-dark">
          <h3 className="text-info">Sports</h3>
          <img src={sports} alt="" height="200px" width="350px"/>
          <p>
            The school promotes sports such as football, athletics, and other games.
            Students develop teamwork, leadership, and physical fitness through active participation which enhances their overall well-being and prepares them to face challenges with confidence and discipline.
          </p>
        </div>

        {/* Clubs */}
        <div className="col-md-4 text-white bg-dark">
          <h3 className="text-info ">Clubs & Societies</h3>
          <img src={clubs} alt="" height="180px" width="320px"/>
          <p>
            Various clubs including debate, science, and leadership groups help students
            build confidence, communication skills, and creativity which enable them to express themselves effectively, think critically, and become responsible and innovative members of society.
          </p>
        </div>

      </div>


<section className="row">
      {/* Discipline Section */}
      <div className="mt-5 col-md-6">
        <h2 className="text-success">Discipline & Values</h2>
        <p>
          Discipline is a core pillar at Kaplong Boys High School. Students are guided
          to uphold strong values such as integrity, responsibility, and respect,
          preparing them to become future leaders.
        </p>
      </div>

      {/* Student Development */}
      <div className="text-center mt-4 col-md-6">
         <h2 className="text-success">Students Development</h2>
        <p className="text-dark">
          Through a balanced approach of academics and co-curricular activities,
          students are equipped with skills necessary for success in university,
          careers, and life beyond school.
        </p>
      </div>
</section>      


      {/* Footer */}
      {/* <footer className="text-light bg-dark p-2 text-center">
        <marquee>
          <h5>Kaplong Boys High School – Discipline | Excellence | Success</h5>
        </marquee> 
      </footer> */}

    </div>
  );
};

export default Students;