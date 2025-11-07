import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import phos from "../../Assets/phos.png"
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m an aspiring Data Scientist with a 
              strong foundation in Mathematics and
              a passion for solving complex problems through technology.
              <br />
              <br />
              I’m proficient in
              <i>
                <b className="purple">
                  {" "}
                  Python, JavaScript, R, Mathematica{" "}
                </b>
              </i>
              — and comfortable working across both backend and frontend development.
              <br />
              <br />
              My main interests include
              <i>
                <b className="purple">
                  {" "}
                  Probability Theory, Statistics, Machine Learning, Deep Learning{" "}
                </b>
              </i>
              <br />
              <br />
              Whenever possible, I like building projects with modern frameworks such as{" "}
              <i>
                <b className="purple">React.js</b> ,{" "}
                <b className="purple">Next.js</b> and {" "}
                <b className="purple">FastApi</b>.
              </i>
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={phos} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
