import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function Crypto() {
    const cryptoPlatforms = [
  {
    name: "Binance",
    description: "The world's largest crypto exchange with 350+ coins and low fees.",
    tags: ["Bitcoin", "Altcoins", "Low Fees"],
  },
  {
    name: "OKX",
    description: "Advanced crypto platform for spot, futures, and staking.",
    tags: ["Futures", "Staking", "Global"],
  },
  {
    name: "KuCoin",
    description: "Popular exchange for trading new tokens and earning passive income.",
    tags: ["New Coins", "Earn", "NFTs"],
  },
  {
    name: "Binance P2P",
    description: "Buy and sell crypto using local payment methods including JazzCash and EasyPaisa.",
    tags: ["P2P", "PKR", "Local Payments"],
  },
];
  return (
    <>
     <div className="crypto-page py-5" style={{ backgroundColor: "#f4f6f9" }}>
      <Container>
        {/* Hero */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold">Cryptocurrency Trading</h1>
          <p className="lead text-muted">
            Trade Bitcoin, Ethereum, and other cryptocurrencies on top exchanges. Learn, compare, and explore the future of finance with Breefa.
          </p>
          <div className="d-flex justify-content-center gap-3 mt-3">
            <Button variant="" style={{background:"#3B7F84", color:"white"}}>Compare Exchanges</Button>
            <Button variant="outline-secondary">Crypto Guide</Button>
          </div>
        </div>

        {/* Why Trade Crypto */}
        <Row className="mb-5">
          <Col md={6}>
            <h2>Why Trade Cryptocurrencies?</h2>
            <p>
              Cryptocurrencies offer decentralized, global financial access. From Bitcoin to DeFi tokens, crypto enables borderless trading and long-term wealth creation.
            </p>
            <ul>
              <li>Trade 24/7 worldwide</li>
              <li>High volatility = high opportunity</li>
              <li>Access new financial technologies</li>
              <li>Earn through staking, farming, and holding</li>
            </ul>
          </Col>
          <Col md={6}>
            <img
              src="https://img.freepik.com/free-vector/cryptocurrency-concept-illustration_114360-2115.jpg"
              alt="Crypto Trading"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>

        {/* Exchanges */}
        <h3 className="mb-4">Top Crypto Exchanges</h3>
        <Row className="mb-5">
          {cryptoPlatforms.map((platform, idx) => (
            <Col md={6} lg={3} className="mb-4" key={idx}>
              <Card className="h-100 shadow-sm border-0">
                <Card.Body>
                  <Card.Title>{platform.name}</Card.Title>
                  <Card.Text>{platform.description}</Card.Text>
                  <div className="mb-2">
                    {platform.tags.map((tag, i) => (
                      <span key={i} className="badge text-secondary me-1" style={{background:"#C2EDCE"}}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button variant="" size="sm" style={{background:"#3B7F84", color:"white"}}>
                    Visit Exchange
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* How to Start */}
        <h3 className="mb-4">How to Start Crypto Trading</h3>
        <Row className="mb-5">
          {[
            "Choose a Trusted Exchange",
            "Create an Account with KYC",
            "Deposit via P2P or Crypto",
            "Start Buying & Selling Coins",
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
        <h3 className="mb-4">Crypto FAQs</h3>
        <Row className="mb-5">
          <Col md={6}>
            <h5>Is cryptocurrency legal in Pakistan?</h5>
            <p>Cryptocurrency is not officially regulated by SBP or SECP, but many users trade using international platforms via P2P.</p>
          </Col>
          <Col md={6}>
            <h5>Can I use JazzCash or Easypaisa for crypto?</h5>
            <p>Yes. Platforms like Binance P2P allow users in Pakistan to buy/sell using local payment methods.</p>
          </Col>
        </Row>

        {/* CTA */}
        <div className="text-center text-white p-5 rounded shadow" style={{background:"#3B7F84"}}>
          <h3>Ready to Enter the Crypto Market?</h3>
          <p className="mb-3">Compare top exchanges, understand risks, and begin your crypto journey with Breefa.</p>
          <Button variant="light">Explore Platforms</Button>
        </div>
      </Container>
    </div>
    </>
  )
}
