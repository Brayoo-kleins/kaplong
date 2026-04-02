import React from 'react';
import logo from './image/OIP (3).webp'
// import im from './image/OIP (7).webp'
import il from './image/OIP (3).webp'
import lo from './image/OIP (3).webp'

const Carousel = () => {
  return (
    <section className="row">
      <div className="col-md-12">

        {/* Carousel starts here */}
        <div className="carousel slide" id="mycarousel" data-bs-ride="carousel">

          {/* Image wrapper */}
          <div className="carousel-inner">

            <div className="carousel-item active">
              <img src={logo} alt='image1' />
            </div>

            <div className="carousel-item">
                 <img src={il} alt="image2" />
            </div>

            <div className="carousel-item">
                 <img src={lo} alt="image3" />
            </div>

          </div>

          {/* Controls */}
          <a className="carousel-control-prev" href="#mycarousel" role="button" data-bs-slide="prev">
            <span className="carousel-control-prev-icon bg-danger" aria-hidden="true"></span>
          </a>

          <a className="carousel-control-next" href="#mycarousel" role="button" data-bs-slide="next">
            <span className="carousel-control-next-icon bg-danger" aria-hidden="true"></span>
          </a>

        </div>

      </div>
    </section>
  );
};

export default Carousel;         