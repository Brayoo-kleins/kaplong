import React from 'react'

const Footer = () => {
  return (
    <div>
        <section className='row bg-info'>
            <div className='col-md-4'>
                <h2>Who We Are</h2>
                <p>
                Kaplong Boys High School is a center of academic excellence committed to nurturing disciplined, responsible, and successful students through quality education and strong moral values.
                </p>
            </div>

            <div className='col-md-4'>
            <h2>Our Mission</h2>
            <p>
            To provide quality education, promote discipline, and develop talented students who are prepared for academic success and future leadership roles.
            </p>
            </div>

            <div className='col-md-4'>
                <h2>Our Vision</h2>
                <p>
                To be a leading academic institution that produces well-rounded, disciplined, and high-achieving students ready to succeed globally.
                </p>
            </div>

        </section>
{/* 
        <footer className="text-light bg-dark p-2 text-center">
          <marquee>
            <h5>Developed by Kaplong Boys High School ICT Project Team © 2026. All rights reserved</h5>
          </marquee> 
        </footer> */}

    </div>
  )
}

export default Footer