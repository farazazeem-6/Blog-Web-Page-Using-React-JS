import React, { Fragment } from "react";

function About() {
  return (
    <Fragment>
      <div className="about-container">
        <img
          src="https://plus.unsplash.com/premium_photo-1683141349129-234e9d6df6cb?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="image"
        />
        <div className="about-text">
          <h1>React development is carried out by passionate developers</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis,
            repellat officiis asperiores laboriosam quas deserunt magni quos
            necessitatibus aperiam beatae?
          </p>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestiae
            blanditiis veritatis quos. Suscipit, veritatis eos.
          </p>
        </div>
      </div>
    </Fragment>
  );
}

export default About;
