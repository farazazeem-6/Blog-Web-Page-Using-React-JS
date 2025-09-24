import React, { Fragment } from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <Fragment>
      <div className="footer">
        <footer>
          <div className="footer-logo">
            <img
              src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
              alt=""
            />
          </div>
          <div className="footer-links">
            <div className="links">
              <h3>RESOURCES</h3>
              <Link to={"/"}>Home</Link>
              <Link to={"/about"}>About</Link>
            </div>
            <div className="links">
              <h3>FOLLOW US</h3>
              <Link to={"/github"}>Github</Link>
              <Link to={"/*"}>Discord</Link>
            </div>
            <div className="links">
              <h3>LEGAL</h3>
              <Link to={"/*"}>Privacy Policy</Link>
              <Link to={"/*"}>Terms and Conditions</Link>
            </div>
          </div>
        </footer>
        <hr />
        <div className="last-footer">
          <p>© 2025FarazAzeem. All Rights Reserved</p>
          <div className="social-icons">
            <img src="/src/assets/fb.png" alt="" />
            <img src="/src/assets/discord.png" alt="" />
            <img src="/src/assets/twitter.png" alt="" />
            <img src="/src/assets/git.png" alt="" />
            <img src="/src/assets/ball.png" alt="" />
          </div>
        </div>
      </div>
    </Fragment>
  );
}

export default Footer;
