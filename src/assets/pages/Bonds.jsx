import React from 'react'
import { Container, Row, Col, Button, Card } from "react-bootstrap";

export default function Bonds() {
  return (
    <>
      <div className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
      <Container>
        {/* Hero Section */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold">Invest in Bonds</h1>
          <p className="lead text-muted">
            Secure long-term returns with fixed-income investments. Explore government and corporate bonds with trusted brokers on Breefa.
          </p>
          <Button variant="" size="lg" style={{background:"#3B7F84", color:"white"}}>Compare Bond Brokers</Button>
        </div>

        {/* Why Bonds Section */}
        <Row className="mb-5">
          <Col md={6}>
            <h3>Why Invest in Bonds?</h3>
            <p>
              Bonds are one of the safest forms of investment, offering steady income and lower risk than stocks. They're ideal for investors looking for predictable returns and portfolio diversification.
            </p>
            <ul>
              <li>Regular fixed interest payments</li>
              <li>Lower risk than equities</li>
              <li>Government and corporate options</li>
              <li>Can be traded or held to maturity</li>
            </ul>
          </Col>
          <Col md={6}>
            <img
              src="https://img.freepik.com/free-vector/investment-data-concept-illustration_114360-7308.jpg"
              alt="Bonds Investment"
              className="img-fluid rounded"
            />
          </Col>
        </Row>

        {/* Broker Recommendations */}
        <h3 className="mb-4">Top Bond Brokers</h3>
        <Row className="g-4 mb-5">
          {[
            {
              name: "AKD Investment",
              desc: "Government bond trading & mutual funds platform.",
            },
            {
              name: "UBL Securities",
              desc: "Buy PIBs and treasury bills with expert guidance.",
            },
            {
              name: "Interactive Brokers",
              desc: "Global access to corporate bonds and ETFs.",
            },
          ].map((broker, i) => (
            <Col md={4} key={i}>
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title>{broker.name}</Card.Title>
                  <Card.Text>{broker.desc}</Card.Text>
                  <Button variant="" size="sm" style={{background:"#3B7F84", color:"white"}}>
                    View Broker
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Educational Section */}
        <Row className="mb-5">
          <Col>
            <h4>Types of Bonds</h4>
            <p><strong>Government Bonds:</strong> Issued by national governments like PIBs, T-Bills in Pakistan.</p>
            <p><strong>Corporate Bonds:</strong> Issued by companies to raise capital. Usually higher returns but slightly more risk.</p>
            <p><strong>Sukuk Bonds:</strong> Islamic bonds compliant with Shariah law, available through select brokers.</p>
          </Col>
        </Row>

        {/* CTA Section */}
        <div className="text-center py-4">
          <h5 className="mb-3">Start Building a Stable Portfolio</h5>
          <Button variant="" size="lg" style={{background:"#3B7F84", color:"white"}}>
            Get Started with Bonds
          </Button>
        </div>
      </Container>
    </div>
    
    </>
  )
}
