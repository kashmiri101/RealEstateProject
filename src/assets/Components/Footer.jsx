import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareTwitter, faSquareInstagram, faLinkedin, faSquareFacebook } from '@fortawesome/free-brands-svg-icons';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <section className="py-5 text-white" style={{ background: "#046066", fontSize: "12px" }}>
      <Container>
        <Row className="gy-4 mt-5">
          <Col lg={3} md={4} sm={6} xs={12}>
            <div>
              <h6>MORE TRUSTED BROKERS</h6>
              <ul className="mt-3 text-light" style={{ lineHeight: "30px", paddingLeft: "0", }}>
                <li><Link to="/BrokerReviews?type=stocks-etfs" style={{textDecoration:"none", color:"white"}}>Stock & ETFs</Link></li>
                <li><Link to="/BrokerReviews?type=forex" style={{textDecoration:"none", color:"white"}}>Forex</Link></li>
                <li><Link to="/BrokerReviews?type=funds" style={{textDecoration:"none", color:"white"}}>Funds</Link></li>
                <li><Link to="/BrokerReviews?type=bonds" style={{textDecoration:"none", color:"white"}}>Bonds</Link></li>
                <li><Link to="/BrokerReviews?type=options" style={{textDecoration:"none", color:"white"}}>Options</Link></li>
                <li><Link to="/BrokerReviews?type=futures" style={{textDecoration:"none", color:"white"}}>Futures</Link></li>
                <li><Link to="/BrokerReviews?type=crypto" style={{textDecoration:"none", color:"white"}}>Crypto</Link></li>
                <li><Link to="/BrokerReviews?type=cfd" style={{textDecoration:"none", color:"white"}}>CFD</Link></li>
              </ul>
            </div> 
          </Col>
          <Col lg={3} md={4} sm={6} xs={12}>
            <div>
              <h6>BROKERS BY CITIES</h6>
              <ul className="mt-3" style={{ lineHeight: "30px", paddingLeft: "0" }}>
                <li>ISLAMABAD</li>
                <li>LAHORE</li>
                <li>KARACHI</li>
                <li>MULTAN</li>
                <li>PESHAWAR</li>
                <li>BAHAWALPUR</li>
                <li>SARGODHA</li>
                <li>RAWALPINDI</li>
              </ul>
            </div>
          </Col>
          <Col lg={3} md={4} sm={6} xs={12}>
            <div>
              <h6>ABOUT BREEFA</h6>
              <ul className="mt-3 list-unstyled" style={{ lineHeight: "30px" }}>
                <li><Link to="/About" className="text-light text-decoration-none">About Us</Link></li>
                <li><Link to="/Tradetype" className="text-light text-decoration-none">Trade Type</Link></li>
                <li><Link to="/TopBrokers" className="text-light text-decoration-none">Top Brokers</Link></li>
                <li><Link to="/BrokeRreviews" className="text-light text-decoration-none">Broker Reviews</Link></li>
                <li><Link to="/CompareBrokers" className="text-light text-decoration-none">Compare Broker</Link></li>
                <li><Link to="/PortfolioTracker" className="text-light text-decoration-none">Portfolio Tracker</Link></li>
                <li><Link to="/Blog" className="text-light text-decoration-none">Blog</Link></li>
                <li><Link to="/Contact" className="text-light text-decoration-none">Contact Us</Link></li>
              </ul>
            </div>
          </Col>

        </Row>

        <hr className="mt-5" />

        <Row>
          <Col lg={8}>
            <div>
              <h6>DISCLAIMER</h6>
              <p>
                Please note that by investing in and/or trading financial instruments, commodities, digital assets, or any other investment products through Breefa.com, you are exposed to a high level of risk, and there is a possibility of losing all your deposited funds. You should only engage in such activities if you fully understand the associated risks and are capable of bearing potential losses. Breefa.com does not provide investment, financial, legal, or any other form of advice. For more details, please refer to our General Terms and Conditions.
              </p>
              <h6>ADVERTISE DISCLOSURE</h6>
              <p>
                At Breefa.com, we value clarity and transparency as fundamental principles. Breefa.com is free to use for everyone, but we may earn a commission from some of our partners at no additional cost to you (you can view the list of such partners here). Please note that all content, comparisons, and information provided by Breefa.com or its affiliates are based on our proprietary professional methodology. This methodology is unbiased, created in the best interest of our users, and is entirely independent of any compensation structure we may have with certain partners.
              </p>
            </div>
          </Col>

          <Col lg={4}>
            <div className="ms-5 mt-4 gap-3 d-flex">
              <FontAwesomeIcon icon={faSquareTwitter} size="2x" />
              <FontAwesomeIcon icon={faLinkedin} size="2x" />
              {/* Instagram Link */}
              <a
                href=" https://www.instagram.com/breefacom?igsh=MWk1YjN6aXMyemY4eQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-light"
              >
                <FontAwesomeIcon icon={faSquareInstagram} size="2x" />
              </a>

              {/* Facebook Link */}
              <a
                href="https://www.facebook.com/share/1F9N9DFYg2/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-light"
              >
                <FontAwesomeIcon icon={faSquareFacebook} size="2x" />
              </a>
            </div>

            <div className="ms-5 mt-3">
              <p>
                Copyright <span className="fw-bold" style={{ color: "#FDAD00" }}>Breefa.com</span> Ltd. 2025.<br />
                Company Reg: C87654
              </p>
            </div>

            <div className="mt-4 ms-5">
              <span style={{ color: "#FDAD00" }}>PRIVACY POLICY</span><br />
              <span style={{ color: "#FDAD00" }}>COOKIES POLICY</span><br />
              <span style={{ color: "#FDAD00" }}>GENERAL TERMS AND CONDITIONS</span><br />
              <span style={{ color: "#FDAD00" }}>COOKIES PREFERENCES</span><br />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
export default Footer;
