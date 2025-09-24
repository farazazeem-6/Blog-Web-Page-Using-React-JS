import React from "react";

function Contact() {
  return (
    <div className="contact">
      <div className="address">
        <h1>Get in Touch</h1>
        <p>Fill in the form to start a conversation</p>
        <div className="adress-detail">
          <div className="one">
            <img src="/src/assets/location.png" alt="" />
            <p>Acme Inc Street,State, <br />Postal Code</p>
          </div>
          <div className="one">
            <img src="/src/assets/phone.png" alt="" />
            <p>+44 1234567890</p>
          </div>
          <div className="one">
            <img src="/src/assets/msg.png" alt="" />
            <p>info@acme.org</p>
          </div>
        </div>
      </div>
      <div className="form">
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="number" placeholder="Telephone Number" />
      </div>
    </div>
  );
}

export default Contact;
