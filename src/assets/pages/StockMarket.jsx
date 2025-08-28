import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function StockMarket() {
    const brokers = [
  {
    name: "AKD Securities",
    description: "Top-rated PSX broker with real-time market access and secure trading.",
    tags: ["PSX", "Pakistan", "Low Commission"],
  },
  {
    name: "JS Global",
    description: "Trusted brokerage offering reliable tools for investors in Pakistan.",
    tags: ["Reliable", "PSX", "Secure"],
  },
  {
    name: "Interactive Brokers",
    description: "Access international stock markets with low fees and global exposure.",
    tags: ["Global", "Advanced Tools", "US Stocks"],
  },
  {
    name: "eToro",
    description: "User-friendly platform for social trading, ideal for beginners.",
    tags: ["Social Trading", "Beginner", "Multi-Asset"],
  },
];
  return (
   <>
     <div className="stock-market-page py-5" style={{ backgroundColor: "#f8f9fa" }}>
      <Container>
        {/* Hero Section */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold">Explore the Stock Market</h1>
          <p className="lead text-muted">
            Discover top brokers, live market insights, and tools tailored for smart stock trading.
          </p>
          <div className="d-flex justify-content-center gap-3 mt-3">
            <Button variant="" style={{background:"#3B7F84", color:"white"}}>Compare Brokers</Button>
            <Button variant="outline-secondary">Learn More</Button>
          </div>
        </div>

        {/* Introduction */}
        <Row className="mb-5">
          <Col md={6}>
            <h2>Why Invest in the Stock Market?</h2>
            <p>
              The stock market is a gateway to long-term financial growth. Whether you're a beginner or
              a seasoned trader, Breefa helps you find the best brokers and tools to succeed.
            </p>
            <ul>
              <li>High liquidity & returns</li>
              <li>Portfolio diversification</li>
              <li>Access to local & global markets</li>
            </ul>
          </Col>
          <Col md={6}>
            <img
              src="https://img.freepik.com/free-vector/stock-market-concept-illustration_114360-5157.jpg"
              alt="Stock Market"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>

        {/* Broker Cards */}
        <h3 className="mb-4">Top Stock Market Brokers</h3>
        <Row className="mb-5">
          {brokers.map((broker, idx) => (
            <Col md={6} lg={3} className="mb-4" key={idx}>
              <Card className="h-100 shadow-sm border-0">
                <Card.Body>
                  <Card.Title>{broker.name}</Card.Title>
                  <Card.Text>{broker.description}</Card.Text>
                  <div className="mb-2">
                    {broker.tags.map((tag, i) => (
                      <span key={i} className="badge text-dark me-1" style={{background:"#C2EDCE"}}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button variant="" size="sm" style={{background:"#3B7F84", color:"white"}}>
                    View Broker
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* How to Start Trading */}
        <h3 className="mb-4">How to Start Trading</h3>
        <Row className="mb-5">
          {["Choose a Broker", "Open Account", "Fund Account", "Start Investing"].map((step, i) => (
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
            <h5>What is the minimum investment for PSX?</h5>
            <p>You can start with as low as PKR 5,000 depending on the broker.</p>
          </Col>
          <Col md={6}>
            <h5>Can I trade international stocks from Pakistan?</h5>
            <p>Yes, with brokers like Interactive Brokers or eToro.</p>
          </Col>
        </Row>

        {/* Final CTA */}
        <div className="text-center text-white p-5 rounded shadow" style={{background:"#3B7F84"}}>
          <h3>Ready to trade smarter?</h3>
          <p className="mb-3">Find the best stock market brokers and start investing today.</p>
          <Button variant="light">Compare Stock Brokers</Button>
        </div>
      </Container>
    </div>
   
   </>
  )
}
