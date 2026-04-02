// import axios from 'axios';
// import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import Footer from './Footer';
import dowload from './image.png'
import KB1 from './image.png'
import Carousel from './Carousel';
import Getproducts from './Getproducts';






const Home = () => {
  return (
    <div>
        <div>
            <h1 className='text-primary '>Kaplong Boys High School</h1>  
            <h3 className='text-primary'>Welcome to Kaplong Boys High School Digital Portal 📚</h3>

            <Carousel/>

            <br /><br />
            <h2 className='text-warning'>Overview</h2>
           
           
            <section className='row'>
                <div className='col-md-3'>
                     <img src={dowload} alt="" />
                    <h4 class="text-success">Academics</h4>

                   
                <p className='text-dark'>
                Explore strong academic programs designed to build excellence in sciences, languages, and humanities. We focus on performance, discipline, and success.
                </p>

               
                <Link to="/academics" className="btn btn-warning">  Learn More</Link>
         
        </div>

                <div className='col-md-3'>
                     <img src={KB1} alt="" srcset="" />
                    <h4 class="text-success">Students</h4>
                <p className='text-dark'>
                Access student resources, learning materials, and updates that help you stay informed, organized, and ready for success.
                </p>

            <Link to="/students" className="btn btn-warning">  Learn More</Link>

                </div>

                <div className='col-md-3'>
                     <img src={KB1} alt="" srcset="" />
                    <h4 class="text-success">Teachers</h4>
                <p className='text-dark'>
                    Dedicated teaching staff committed to guiding students, delivering quality education, and shaping future leaders.
               </p>

                   <Link to="/teachers" className="btn btn-warning">  Learn More</Link>

                </div>

                <div className='col-md-3'>
                     <img src={KB1} alt="" srcset="" />
                    <h4 class="text-success">School Life</h4>
                <p className='text-dark'>
                    Experience a balanced school life with academics, sports, clubs, and activities that build talent and discipline.
               </p>
                   <Link to="/schoollife" className="btn btn-warning">  Learn More</Link>

               
                

                </div>

             <br /><br />
             <h3>Latest Notices</h3>
             <Getproducts/>
             
                <br/><br/> <br/>
                <h3 className='text-success'>About us</h3>
                <p className='text-dark'>
                Kaplong Boys High School is committed to academic excellence, discipline, and holistic development. We aim to nurture responsible students who excel in academics, leadership, and character building while preparing them for future success.
                </p>
            </section>


    <Footer/>
        </div>
    </div>


    
  )
}

export default Home