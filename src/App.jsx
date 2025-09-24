import React, { Fragment } from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Github from "./pages/Github";
import ErrorPage from "./pages/ErrorPage";


function App() {
  return (
    <Fragment>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About/>}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/github" element={<Github />}></Route>
        </Route>
        <Route path="/*" element={<ErrorPage/>}></Route>
      </Routes>
    </Fragment>
  );
}

export default App;
