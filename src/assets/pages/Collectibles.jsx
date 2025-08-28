import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function Collectibles() {
  return (
   <>
   <div className="py-5 bg-white">
      <Container>
        {/* Header Section */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold">Collectibles</h1>
          <p className="lead text-muted">
            Explore the exciting world of physical and digital collectibles — from vintage watches and trading cards to NFTs and rare art.
          </p>
          <Button variant="" size="lg" style={{background:"#3B7F84", color:"white"}}>Browse Collectible Assets</Button>
        </div>

        {/* What Are Collectibles? */}
        <Row className="align-items-center mb-5">
          <Col md={6}>
            <img
              src="https://img.freepik.com/free-vector/auction-concept-illustration_114360-1505.jpg"
              alt="Collectibles"
              className="img-fluid rounded"
            />
          </Col>
          <Col md={6}>
            <h3>What Are Collectibles?</h3>
            <p>
              Collectibles are rare, valuable items that appreciate over time due to scarcity, demand, and uniqueness. They include both tangible items and digital forms like NFTs.
            </p>
            <ul>
              <li>Sports Memorabilia (jerseys, cards)</li>
              <li>Rare Coins & Stamps</li>
              <li>Vintage Watches & Antiques</li>
              <li>Comics, Toys, and Games</li>
              <li>Digital Art & NFTs</li>
            </ul>
          </Col>
        </Row>

        {/* Featured Platforms */}
        <h3 className="mb-4">Top Collectible Marketplaces</h3>
        <Row className="g-4 mb-5">
          {[
            {
              name: "eBay Collectibles",
              desc: "A trusted platform to buy and sell collectibles worldwide.",
            },
            {
              name: "Rarible",
              desc: "Buy, sell, or mint digital collectibles & NFTs securely.",
            },
            {
              name: "Heritage Auctions",
              desc: "Leading auction house for comics, coins, and pop culture items.",
            },
          ].map((platform, i) => (
            <Col md={4} key={i}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title>{platform.name}</Card.Title>
                  <Card.Text>{platform.desc}</Card.Text>
                  <Button variant="" size="sm" style={{background:"#3B7F84", color:"white"}}>
                    Visit Site
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Investment Benefits */}
        <Row className="mb-5">
          <Col md={6}>
            <h4>Why Invest in Collectibles?</h4>
            <ul>
              <li>Scarcity drives long-term value</li>
              <li>Inflation-resistant alternative asset</li>
              <li>Passion-driven investing with emotional value</li>
              <li>Digital collectibles offer 24/7 global trading</li>
            </ul>
          </Col>
          <Col md={6}>
            <img
              src="https://img.freepik.com/free-vector/auction-bid-concept-illustration_114360-7212.jpg"
              alt="Collectible Investment"
              className="img-fluid rounded"
            />
          </Col>
        </Row>

        {/* CTA */}
        <div className="text-center mt-4">
          <h5 className="mb-3">Start Your Collectible Journey on Breefa</h5>
          <Button variant="" size="lg" style={{background:"#3B7F84", color:"white"}}>List or Discover Now</Button>
        </div>
      </Container>
    </div>
   </>
  )
}
