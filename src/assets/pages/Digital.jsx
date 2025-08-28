import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function Digital() {
  return (
   <>
    <div className="py-5 bg-light">
      <Container>
        {/* Hero Section */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold">Digital & Web Assets</h1>
          <p className="lead text-muted">
            Invest in the future of online value. From domains to digital art, discover how to buy, sell, and trade web-based assets on Breefa.
          </p>
          <Button variant="" size="lg" style={{background:"#3B7F84", color:"white"}}>Compare Platforms</Button>
        </div>

        {/* What Are Digital Assets */}
        <Row className="align-items-center mb-5">
          <Col md={6}>
            <img
              src="https://img.freepik.com/free-vector/digital-asset-management-concept-illustration_114360-8853.jpg"
              alt="Digital Assets"
              className="img-fluid rounded"
            />
          </Col>
          <Col md={6}>
            <h3>What Are Digital & Web Assets?</h3>
            <p>
              Digital assets are online-based items that hold value — such as domain names, e-commerce stores, NFTs, SaaS tools, and more. These assets can be bought, traded, and sold just like physical properties.
            </p>
            <ul>
              <li>Domain Names (e.g. breefa.com)</li>
              <li>Established Websites & Blogs</li>
              <li>Mobile Apps / SaaS Products</li>
              <li>NFTs (Non-Fungible Tokens)</li>
              <li>Digital Courses & E-books</li>
            </ul>
          </Col>
        </Row>

        {/* Platforms Section */}
        <h3 className="mb-4">Popular Marketplaces</h3>
        <Row className="g-4 mb-5">
          {[
            {
              name: "Flippa",
              desc: "Buy and sell websites, domains, and online businesses globally.",
            },
            {
              name: "OpenSea",
              desc: "The largest NFT marketplace for digital art, gaming assets, and collectibles.",
            },
            {
              name: "Afternic",
              desc: "A premium domain marketplace with high-value names.",
            },
          ].map((platform, i) => (
            <Col md={4} key={i}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title>{platform.name}</Card.Title>
                  <Card.Text>{platform.desc}</Card.Text>
                  <Button variant="outline-dark" size="sm">
                    Visit Site
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Investor Benefits */}
        <Row className="mb-5">
          <Col md={6}>
            <h4>Why Invest in Digital Assets?</h4>
            <ul>
              <li>Low entry barrier with high ROI potential</li>
              <li>100% online ownership and global access</li>
              <li>Rapid market growth in web assets</li>
              <li>Diversification beyond traditional finance</li>
            </ul>
          </Col>
          <Col md={6}>
            <img
              src="https://img.freepik.com/free-vector/blockchain-technology-concept-illustration_114360-9116.jpg"
              alt="Web Investment"
              className="img-fluid rounded"
            />
          </Col>
        </Row>

        {/* CTA */}
        <div className="text-center mt-4">
          <h5 className="mb-3">Start Investing in Digital Value</h5>
          <Button variant="" size="lg" style={{background:"#3B7F84", color:"white"}} >Explore Opportunities</Button>
        </div>
      </Container>
    </div>
   
   </>
  )
}
