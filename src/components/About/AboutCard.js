import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Fabián Urbina</span>{" "}
            from <span className="purple">Chile</span> <img src="https://flagcdn.com/w20/cl.png" alt="Chile" width="20" height="15"/>.
            <br />
            I’m currently looking for{" "}
            <span className="purple">Data Analist</span> and{" "}
            <span className="purple">Data Scientist positions.</span>
            <br />I hold a Bachelor's Degree in{" "}
            <span className="purple">Mathematics</span> from{" "}
            <span className="purple">Pontificia Universidad Católica de Chile</span>.
            <br />
            <br />
            In my free time, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> RPG's and Fighting Games 🎮 🕹️
            </li>
            <li className="about-activity">
              <ImPointRight /> Listening and playing music 🎶 🎹
            </li>
            <li className="about-activity">
              <ImPointRight /> Football and Gym ⚽ 🏋️
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Having fun solving complex problems"{" "}
          </p>
          <footer className="blockquote-footer">Fabián</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
