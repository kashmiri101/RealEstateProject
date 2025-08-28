import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function Emerging() {
  return (
    <div className="py-5 bg-light">
      <Container>
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold">Other Emerging Assets</h1>
          <p className="lead text-muted">
            Dive into the future of investing with emerging asset classes that go beyond traditional markets. Stay ahead with new trends and opportunities.
          </p>
          <Button variant="" size="lg" style={{background:"#3B7F84", color:"white"}}>Explore Emerging Assets</Button>
        </div>

        {/* Overview */}
        <Row className="align-items-center mb-5">
          <Col md={6}>
            <img
              src="https://img.freepik.com/free-vector/market-trends-concept-illustration_114360-1473.jpg"
              alt="Emerging Assets"
              className="img-fluid rounded"
            />
          </Col>
          <Col md={6}>
            <h3>What Are Emerging Assets?</h3>
            <p>
              Emerging assets represent innovative investment options outside mainstream categories. They’re driven by technology, cultural shifts, and global trends. These are ideal for modern investors seeking diversification.
            </p>
            <ul>
              <li>Fractional Ownership Platforms</li>
              <li>Music Royalties</li>
              <li>Green Energy Credits (Carbon Tokens)</li>
              <li>Tokenized Real Estate</li>
              <li>Intellectual Property Investments</li>
            </ul>
          </Col>
        </Row>

        {/* Featured Platforms */}
        <h3 className="mb-4">Trending Emerging Platforms</h3>
        <Row className="g-4 mb-5">
          {[
            {
              name: "Royal.io",
              desc: "Invest in music royalties directly from artists.",
            },
            {
              name: "RealT",
              desc: "Buy tokenized shares of real estate properties.",
            },
            {
              name: "Carbon Trade Exchange",
              desc: "Trade carbon credits to support green initiatives.",
            },
          ].map((item, i) => (
            <Col md={4} key={i}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title>{item.name}</Card.Title>
                  <Card.Text>{item.desc}</Card.Text>
                  <Button variant="" size="sm" style={{background:"#3B7F84", color:"white"}}>Visit Site</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Benefits Section */}
        <Row className="mb-5">
          <Col md={6}>
            <h4>Why Consider Emerging Assets?</h4>
            <ul>
              <li>High growth potential</li>
              <li>Early adoption advantages</li>
              <li>Technology-backed investments</li>
              <li>Diversification beyond traditional classes</li>
            </ul>
          </Col>
          <Col md={6}>
            <img
              src="https://img.freepik.com/free-vector/futuristic-investment-concept-illustration_114360-8960.jpg"
              alt="Benefits of Emerging Assets"
              className="img-fluid rounded"
            />
          </Col>
        </Row>

        {/* CTA */}
        <div className="text-center">
          <h5 className="mb-3">Start Investing in the Future with Breefa</h5>
          <Button variant="" size="lg" style={{background:"#3B7F84", color:"white"}}>Get Started Now</Button>
        </div>
      </Container>
    </div>
  )
}
