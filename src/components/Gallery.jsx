import React from "react";
import KB1 from "./image.png";
import dowload from "./image.png";

const Gallery = () => {
  return (
    <div className="container mt-4">

      {/* HEADER */}
      <div className="text-center bg-dark text-white p-4 rounded">
        <h1>School Gallery</h1>
        <p>
          A glimpse into life at Kaplong Boys High School — academics, sports,
          events, and daily activities.
        </p>
      </div>

      {/* CATEGORY TABS (UI STYLE ONLY) */}
      <div className="text-center mt-4">
        <button className="btn btn-warning m-1">All</button>
        <button className="btn btn-outline-warning m-1">Academics</button>
        <button className="btn btn-outline-warning m-1">Sports</button>
        <button className="btn btn-outline-warning m-1">Events</button>
        <button className="btn btn-outline-warning m-1">Boarding</button>
      </div>

      {/* IMAGE GRID */}
      <div className="row mt-4">

        {/* IMAGE 1 */}
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm">
            <img src={KB1} className="img-fluid gallery-img" alt="school" />
            <div className="p-2">
              <h6 className="text-success">Morning Assembly</h6>
              <p className="small text-muted">
                Students gathering for daily morning briefing and discipline check.
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE 2 */}
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm">
            <img src={dowload} className="img-fluid gallery-img" alt="classroom" />
            <div className="p-2">
              <h6 className="text-success">Classroom Learning</h6>
              <p className="small text-muted">
                Students actively engaged in academic lessons and group discussions.
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE 3 */}
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm">
            <img src={KB1} className="img-fluid gallery-img" alt="sports" />
            <div className="p-2">
              <h6 className="text-success">Sports Activities</h6>
              <p className="small text-muted">
                Football, athletics, and teamwork during school sports sessions.
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE 4 */}
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm">
            <img src={dowload} className="img-fluid gallery-img" alt="boarding" />
            <div className="p-2">
              <h6 className="text-success">Boarding Life</h6>
              <p className="small text-muted">
                Students in dormitories building unity and discipline.
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE 5 */}
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm">
            <img src={KB1} className="img-fluid gallery-img" alt="event" />
            <div className="p-2">
              <h6 className="text-success">School Events</h6>
              <p className="small text-muted">
                Cultural days, celebrations, and school ceremonies.
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE 6 */}
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm">
            <img src={dowload} className="img-fluid gallery-img" alt="teachers" />
            <div className="p-2">
              <h6 className="text-success">Teacher Guidance</h6>
              <p className="small text-muted">
                Teachers mentoring students for academic success.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* FOOTER NOTE */}
      <div className="text-center mt-4">
        <p className="text-muted">
          Kaplong Boys High School © All Rights Reserved
        </p>
      </div>

    </div>
  );
};

export default Gallery;