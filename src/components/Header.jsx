import React, { Fragment } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../App.css";

function Header() {
  const navigate = useNavigate();
  return (
    <Fragment>
      <header>
        <div className="logo">
          <NavLink>
            <img
              src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
              alt="logo-img"
            />
          </NavLink>
        </div>
        <nav className="NavBar">
          <NavLink to={"/"}>Home</NavLink>
          <NavLink to={"/about"}>About</NavLink>
          <NavLink to={"/contact"}>Contact</NavLink>
          <NavLink to={"/github"}>Github</NavLink>
        </nav>
        <div className="auth">
          <button onClick={() => navigate("/*")} className="login">
            Login
          </button>
          <button onClick={() => navigate("/*")} className="get-started">Get started</button>
        </div>
      </header>
    </Fragment>
  );
}

export default Header;
