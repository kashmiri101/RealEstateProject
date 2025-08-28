import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function Commodities() {
    const commoditiesBrokers = [
  {
    name: "GoldBar Brokers",
    description: "Trade gold, silver, and other metals with tight spreads and real-time charts.",
    tags: ["Gold", "Silver", "Metals"],
  },
  {
    name: "OilTrade Pro",
    description: "Get access to crude oil and natural gas trading with advanced risk tools.",
    tags: ["Crude Oil", "Gas", "Energy"],
  },
  {
    name: "Multan Exchange",
    description: "Pakistan-based broker specializing in agricultural and metal commodities.",
    tags: ["PSX", "Wheat", "Gold"],
  },
  {
    name: "eToro",
    description: "Trade a wide range of global commodities with social trading features.",
    tags: ["Commodities", "Global", "User Friendly"],
  },
];

  return (
    <>
     <div className="commodities-page py-5" style={{ backgroundColor: "#f4f6f9" }}>
      <Container>
        {/* Hero */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold">Commodities Trading</h1>
          <p className="lead text-muted">
            Trade gold, oil, silver, and other global commodities on the best platforms. Discover brokers, compare features, and start investing with confidence.
          </p>
          <div className="d-flex justify-content-center gap-3 mt-3">
            <Button variant="" style={{background:"#3B7F84", color:"white"}} >Compare Brokers</Button>
            <Button variant="outline-secondary">Explore Commodities</Button>
          </div>
        </div>

        {/* Why Trade Commodities */}
        <Row className="mb-5">
          <Col md={6}>
            <h2>Why Trade Commodities?</h2>
            <p>
              Commodities like gold, oil, and wheat are essential economic assets. Trading them offers portfolio diversification, inflation protection, and high volatility for active traders.
            </p>
            <ul>
              <li>Hedge against inflation</li>
              <li>Global economic exposure</li>
              <li>Opportunities in volatile markets</li>
            </ul>
          </Col>
          <Col md={6}>
            <img
              src="https://img.freepik.com/free-vector/commodity-trading-concept-illustration_114360-8667.jpg"
              alt="Commodity Trading"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>

        {/* Broker Cards */}
        <h3 className="mb-4">Top Commodity Brokers</h3>
        <Row className="mb-5">
          {commoditiesBrokers.map((broker, idx) => (
            <Col md={6} lg={3} className="mb-4" key={idx}>
              <Card className="h-100 shadow-sm border-0">
                <Card.Body>
                  <Card.Title>{broker.name}</Card.Title>
                  <Card.Text>{broker.description}</Card.Text>
                  <div className="mb-2">
                    {broker.tags.map((tag, i) => (
                      <span key={i} className="badge text-secondary me-1" style={{background:"#F4F6F9"}}>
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

        {/* How to Start Trading Commodities */}
        <h3 className="mb-4">How to Start Commodity Trading</h3>
        <Row className="mb-5">
          {["Choose a Commodity Broker", "Create a Trading Account", "Research Commodities", "Start Trading"].map(
            (step, i) => (
              <Col md={3} className="text-center" key={i}>
                <div className="p-3 border rounded bg-white shadow-sm">
                  <h4 className="fw-bold">{i + 1}</h4>
                  <p className="mt-2">{step}</p>
                </div>
              </Col>
            )
          )}
        </Row>

        {/* FAQs */}
        <h3 className="mb-4">FAQs</h3>
        <Row className="mb-5">
          <Col md={6}>
            <h5>Can I trade gold or oil from Pakistan?</h5>
            <p>Yes, many international brokers offer access to gold, oil, and other commodities to Pakistani residents.</p>
          </Col>
          <Col md={6}>
            <h5>What is the minimum investment?</h5>
            <p>It depends on the broker — some offer commodity CFDs starting as low as $50 or PKR 5,000.</p>
          </Col>
        </Row>

        {/* Final CTA */}
        <div className="text-center text-white p-5 rounded shadow" style={{background:"#3B7F84"}}>
          <h3>Start Trading Commodities Today</h3>
          <p className="mb-3">Compare brokers and start your journey in global commodity markets with Breefa.</p>
          <Button variant="light">Compare Brokers</Button>
        </div>
      </Container>
    </div>
    </>
  )
}
