import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";


export default function Derivatives() {
    const derivativeBrokers = [
  {
    name: "Interactive Brokers",
    description: "Trade futures, options, and CFDs on global markets with professional tools.",
    tags: ["Options", "Futures", "CFDs"],
  },
  {
    name: "Deriv",
    description: "User-friendly platform for binary options, CFDs, and synthetic indices.",
    tags: ["Binary Options", "CFDs", "Synthetic Indices"],
  },
  {
    name: "Exness",
    description: "Popular broker offering forex and commodity CFDs with leverage up to 1:2000.",
    tags: ["Forex CFDs", "Commodities", "High Leverage"],
  },
  {
    name: "XM",
    description: "Global broker with educational resources and various derivative instruments.",
    tags: ["CFDs", "Education", "Low Spread"],
  },
];

  return (
   <>
   <div className="derivatives-page py-5" style={{ backgroundColor: "#f4f6f9" }}>
      <Container>
        {/* Hero */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold">Derivatives Trading</h1>
          <p className="lead text-muted">
            Trade futures, options, and CFDs on top global platforms. Discover powerful strategies, compare brokers, and manage risk with Breefa.
          </p>
          <div className="d-flex justify-content-center gap-3 mt-3">
            <Button variant="" style={{background:"#3B7F84", color:"white"}}>Compare Brokers</Button>
            <Button variant="outline-secondary">Learn Derivatives</Button>
          </div>
        </div>

        {/* Why Trade Derivatives */}
        <Row className="mb-5">
          <Col md={6}>
            <h2>What Are Derivatives?</h2>
            <p>
              Derivatives are financial contracts that derive their value from underlying assets like stocks, commodities, or currencies. They allow you to speculate on price movements without owning the asset.
            </p>
            <ul>
              <li>Trade rising or falling markets</li>
              <li>Hedge against risk</li>
              <li>Access global markets with leverage</li>
              <li>Speculate with futures, options, or CFDs</li>
            </ul>
          </Col>
          <Col md={6}>
            <img
              src="https://img.freepik.com/free-vector/futures-contract-concept-illustration_114360-8852.jpg"
              alt="Derivatives Trading"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>

        {/* Broker Cards */}
        <h3 className="mb-4">Top Derivatives Brokers</h3>
        <Row className="mb-5">
          {derivativeBrokers.map((broker, idx) => (
            <Col md={6} lg={3} className="mb-4" key={idx}>
              <Card className="h-100 shadow-sm border-0">
                <Card.Body>
                  <Card.Title>{broker.name}</Card.Title>
                  <Card.Text>{broker.description}</Card.Text>
                  <div className="mb-2">
                    {broker.tags.map((tag, i) => (
                      <span key={i} className="badge text-secondary me-1" style={{background:"#C2EDCE"}}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button variant="" size="sm" style={{background:"#046066", color:"white"}}>
                    View Broker
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* How to Start Derivative Trading */}
        <h3 className="mb-4">How to Start Derivatives Trading</h3>
        <Row className="mb-5">
          {[
            "Choose a Regulated Broker",
            "Open a Margin Trading Account",
            "Understand Futures & Options",
            "Start with Risk Management",
          ].map((step, i) => (
            <Col md={3} className="text-center" key={i}>
              <div className="p-3 border rounded bg-white shadow-sm">
                <h4 className="fw-bold">{i + 1}</h4>
                <p className="mt-2">{step}</p>
              </div>
            </Col>
          ))}
        </Row>

        {/* FAQs */}
        <h3 className="mb-4">FAQs</h3>
        <Row className="mb-5">
          <Col md={6}>
            <h5>Are derivatives allowed in Pakistan?</h5>
            <p>
              Yes. PSX offers futures contracts, and international platforms offer CFDs and options. However, always verify regulatory status before trading.
            </p>
          </Col>
          <Col md={6}>
            <h5>What’s the difference between options and CFDs?</h5>
            <p>
              Options give you the right (but not obligation) to buy/sell, while CFDs allow you to speculate on price changes without owning the asset.
            </p>
          </Col>
        </Row>

        {/* CTA */}
        <div className="text-center text-white p-5 rounded shadow" style={{background:"#046066"}}>
          <h3>Trade Smarter with Derivatives</h3>
          <p className="mb-3">Explore contracts, strategies, and top brokers — all on Breefa.</p>
          <Button variant="light">Compare Derivatives Brokers</Button>
        </div>
      </Container>
    </div>
   </>
  )
}
