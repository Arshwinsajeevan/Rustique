import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import img1 from "../Assets/img1.jpg";
import img2 from "../Assets/img2.jpg";
import "./Home.css";
import logo from "../Assets/muhammad-arief-mdx0hIuY8JI-unsplash.jpg";
import { Link } from "react-router-dom";

const images = [
 
  "https://images.unsplash.com/photo-1560697043-f880bb028f1e?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1526269982786-96fcd6b53d45?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1640615275247-0562cdd3e88b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  
];

function Home() {
  return (
    <div>
      <div class="topnav">
        <div class="topnav-right">
          {/* <Link to="/Login"> */}
          <a href="/Login">Login</a>
          {/* </Link> */}
          <a href="#middle">About Us</a>
        </div>
      </div>
      <div className="box">
        <Carousel useKeyboardArrows={true}>
          {images.map((URL, index) => (
            <div className="slide">
              <img alt="sample_file" src={URL} key={index} />
            </div>
          ))}
        </Carousel>
      </div>
      <div className="texts text-center container p-5">
        <h2>THE GREATEST STORIES SHOULD LIVE FOREVER. </h2>
        <br></br>
        <br></br>
        <h5>
          Antique Story is, simply, all about the story. We take great pride in
          culling out the most profound narratives from the past, and retelling
          them through the lens of vintage artifacts, home décor and handpicked
          collectibles. No matter what form they take and where they go, the
          stories live on. Join us in giving these stories a new life.
        </h5>
      </div>
      <br></br>
      <br></br>
      <div className="texts">
        <Container>
          <Row>
            <Col>
              <img src={img1} alt="img1"></img>
            </Col>
            <Col className="text-center pt-5 mt-5">
              <h3>OUR HISTORY DESERVES A FUTURE.</h3>

              <h6 className="mt-5 pt-5">
                All our work at Antique Story is a natural extension of this
                spirit. As heirs to the glorious legacy of India that spans
                millennia and defies imaginations, it is our pleasure and
                privilege to conserve the treasures of this time, and pass them
                on, unadulterated, to the generations of the future.
              </h6>
            </Col>
          </Row>
        </Container>
        <br></br>
        <Container className="pt-3">
          <Row>
            <Col className="text-center pt-5 mt-5">
              <h3>THE ONE THING ART MUST HAVE IS HEART.</h3>

              <h6 id="" className="mt-5 pt-5">
                At antique story, we put great thought and passion into what we
                pick and why we pick it. From rare folk art to exquisitely
                carved wooden panels , every object you will discover in this
                space carries deep inspiration, meaning and joy in equal
                measures. Much more than pieces of decoration, they are lessons
                on life itself. Nothing less can be called art.
              </h6>
            </Col>

            <Col>
              <img className="width" src={img2} alt="img2"></img>
            </Col>
          </Row>
        </Container>
      </div>
      <br></br>
      <br></br>
      <div className="bg-light">
        <div className="container text-center ">
          <h3 className="about" id="middle">
            About Us
          </h3>
          <div className="row align-items-start">
            <div className="col mt-5">
              <h5> Preserving the Past, One Treasure at a Time</h5>
              <br></br>
              <p>
                Welcome to Antique Story, your gateway to the timeless charm of
                history. We are passionate about connecting people with
                authentic antiques that carry the stories of generations past.
                Our mission is simple: to conserve the treasures of history and
                make them accessible to everyone who values the artistry,
                craftsmanship, and rich narratives of bygone eras.
              </p>
              <br></br>
              <h5>Our Vision</h5>
              <br></br>
              <p>
                At Antique Story, we believe every antique tells a story—of
                culture, legacy, and human ingenuity. Our vision is to create a
                world where these stories are not only preserved but also
                celebrated by generations to come.
              </p>
              <br></br>
              <h5>What We Offer</h5>
              <br></br>
              <p>
                We curate an exquisite collection of antiques that span
                categories such as vintage home décor, rare collectibles,
                traditional artwork, and more. Whether you’re a collector, a
                history enthusiast, or someone looking to add a touch of vintage
                elegance to your space, you’ll find something extraordinary
                here.
              </p>
            </div>
          </div>
          <img className="antique p-4" src={logo} alt="Logo" />
          <br></br>

          <h5>Why Choose Us?</h5>
          <br></br>
          <p>
            Authenticity Guaranteed: Every item listed on our platform undergoes
            a thorough verification process by our dedicated team of experts.
            Community-Driven: We connect sellers and buyers who share a love for
            preserving history. Seamless Experience: From browsing to
            purchasing, our platform is designed to make your antique journey
            delightful and hassle-free.
          </p>
          <br></br>
          <h5>Our Story</h5>
          <p>
            Founded with a deep respect for the past, Antique Story was born out
            of a desire to bring the beauty of history into modern living. Each
            item in our collection has been carefully handpicked, not just for
            its aesthetic appeal but for the story it carries. By giving these
            treasures a new home, we honor their legacy and ensure they continue
            to inspire.
          </p>
        </div>
        <br></br>
      </div>

      <br></br>
      <br></br>
    </div>
  );
}
export default Home;
