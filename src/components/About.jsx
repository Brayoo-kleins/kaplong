import React from "react";
import bod from './image/OIP (7).webp'
const About = () => {
  return (

    <div className="container mt-4">

      <h1 className="text-center text-primary mb-4">
        About Us
      </h1>

      <p className="text-secondary text-center mb-4  text-danger">
        School Motto: Only The Best
      </p>

      <hr />
      <section className="row">


      <div className="col-md-3">
      <h3 className="text-success"> School Overview</h3>
      <p>
        Kaplong Boys High School is a well-established learning institution committed to providing
        quality education and shaping disciplined, responsible, and academically excellent students.
        The school focuses on holistic development to prepare learners for future success in society.
      </p>
      </div>

       <div className="col-md-3">
      <h3 className="text-success"> Our Mission</h3>
      <p>
        To provide quality education that nurtures academic excellence, discipline, leadership,
        and personal growth in a supportive and motivating environment.
      </p>
      </div>

       <div className="col-md-3">
      <h3 className="text-success"> Our Vision</h3>
      <p>
        To be a leading center of academic excellence producing well-rounded students
        who positively impact society.
      </p>

        </div>

       <div className="col-md-3">
      <h3 className="text-success"> Our Core Values</h3>
      <p>
         Integrity,Proffessionality, Hard work and Teamwork
      </p>

      </div>
    </section>
<section className="row">
     <div className="col-md-6 bg-warning">
      <h1 className="text-primary">School Anthem</h1>
      <h4 className="text-dark">
          Kaplong, boys high, a school of choice to nature academic excellence, with quality sustainable dynamic education, interity proffessionalism and teamwork,a school of vision making men, ready to face the world, -we soldier on... we soldier on, in God we trust... in God we trust, - Kaplong,,, Only The Best 
      </h4>
      </div>
      <div className="col-md-6">
        <img src={bod} alt="" height="300px" width="400px" />
      </div>
 </section>     
      <hr />

<section className="row">
      <div className="col-md-4">
      <h3 className="text-success">  School Overview</h3>
      <p>
        Kaplong Boys High School is one of the most well-known schools in terms of discipline, academic excellence, and holistic development of learners. Founded in 1964 and located in Sotik, Bomet County, the school continues to nurture responsible and successful students.
        
      </p>

      </div>

      <div className="col-md-4">
      <h3 className="text-success">Administration</h3>
      <p>
        The school is led by Principal Mr. Poul Langat, assisted by Mr. Edwin Chirchir (Deputy Principal – Administration), Mr. Henry Cheruiyot (Deputy Principal – Academics), and Mr. Chemiryot, forming a strong leadership team committed to excellence.
        Also, our dedicated teaching staff and administration work together to ensure students
        receive the best guidance both academically and morally.
      </p>

      </div>

      <div className="col-md-4">
      <h3 className="text-success">Achievements & Performance</h3>
      <p>
        Kaplong Boys High School is widely recognized for its strong performance in national examinations and continuous academic improvement. The school has built a reputation for excellence in both academics and discipline.

        Kaplong Boys High School continues to grow as a center of excellence,
          committed to shaping the future of every learner.
      </p>
      </div>

     
   </section>   
   <footer className="bg-info text-dark" >
       <section className="row">
           <div className="col-md-6">
           <h3>Get in touch with us through</h3>
           <ul>
            <li>0743072385</li>
            <li>Kaplonboys@mail.com</li>
            <li>Location: Bomet,Sotik</li>

           </ul>
           </div>

           <div className="col-md-6" >
            <h4>Enter Your Messae Here</h4>
            <textarea placeholder="leave comment" cols='40' rows="5"></textarea>
           </div>
       </section>
       {/* <marquee  direction="" className="text-danger">Committed to excellence in discipline, academics, and character development.</marquee> */}
   </footer>
   

    </div>
  );
};

export default About;