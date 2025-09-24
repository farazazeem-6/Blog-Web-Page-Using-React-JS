import React, { Fragment } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <Fragment>
      <div className="container">
        <div className="home-img">
          <img src="/src/assets/asset 1.jpeg" alt="image1" />
        </div>
        <div className="home-text">
          <h1>Download Now</h1>
          <h2>Lorem Ipsum</h2>
          <button onClick={() => navigate("/*")} className="download">
            <img src="/src/assets/play-store.png" alt="" />
            <span>Download now</span>
          </button>
        </div>
      </div>
      <div className="sub-container">
        <img src="/src/assets/asset 15.png" alt="" />
      </div>
      <hr />
    </Fragment>
  );
}

export default Home;
