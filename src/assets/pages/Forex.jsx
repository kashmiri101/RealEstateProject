import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function Forex() {
    const forexBrokers = [
        {
            name: "OctaFX",
            description: "Trusted forex broker with tight spreads and leverage up to 1:500.",
            tags: ["PKR/USD", "Low Spread", "MetaTrader"],
        },
        {
            name: "Exness",
            description: "Trade forex 24/7 with lightning-fast execution and local deposit options.",
            tags: ["Instant Execution", "Local Bank Transfer", "Leverage"],
        },
        {
            name: "XM",
            description: "Global broker offering over 50+ currency pairs with educational support.",
            tags: ["Beginner-Friendly", "Global", "Free Training"],
        },
        {
            name: "FBS",
            description: "High leverage forex broker popular among Pakistani traders.",
            tags: ["High Leverage", "PKR Deposits", "24/7 Support"],
        },
    ];

    return (
        <>
            <div className="forex-page py-5" style={{ backgroundColor: "#f4f6f9" }}>
                <Container>
                    {/* Hero */}
                    <div className="text-center mb-5">
                        <h1 className="display-5 fw-bold">Forex Trading</h1>
                        <p className="lead text-muted">
                            Trade global currencies like USD, EUR, GBP, and PKR with the most trusted brokers. Learn, compare, and start your forex journey with Breefa.
                        </p>
                        <div className="d-flex justify-content-center gap-3 mt-3">
                            <Button variant="" style={{background:"#3B7F84", color:"white"}}>Compare Forex Brokers</Button>
                            <Button variant="outline-secondary">Learn Forex Basics</Button>
                        </div>
                    </div>

                    {/* Why Trade Forex */}
                    <Row className="mb-5">
                        <Col md={6}>
                            <h2>Why Trade Forex?</h2>
                            <p>
                                The forex market is the world’s largest financial market with over $6 trillion traded daily. It offers flexibility, liquidity, and 24-hour trading opportunities.
                            </p>
                            <ul>
                                <li>Trade 24/5 – day or night</li>
                                <li>Low capital requirement</li>
                                <li>High leverage options</li>
                                <li>Earn from rising or falling currencies</li>
                            </ul>
                        </Col>
                        <Col md={6}>
                            <img
                                src="https://img.freepik.com/free-vector/forex-trading-concept-illustration_114360-9151.jpg"
                                alt="Forex Trading"
                                className="img-fluid rounded shadow"
                            />
                        </Col>
                    </Row>

                    {/* Forex Brokers */}
                    <h3 className="mb-4">Top Forex Brokers</h3>
                    <Row className="mb-5">
                        {forexBrokers.map((broker, idx) => (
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
                                        <Button variant="" size="sm" style={{background:"#3B7F84", color:"white"}}>
                                            View Broker
                                        </Button>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>

                    {/* How to Start Forex Trading */}
                    <h3 className="mb-4">How to Start Forex Trading</h3>
                    <Row className="mb-5">
                        {[
                            "Pick a Reliable Forex Broker",
                            "Create a Free Account",
                            "Practice with Demo Account",
                            "Trade Live with Real Funds",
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
                    <h3 className="mb-4">Forex FAQs</h3>
                    <Row className="mb-5">
                        <Col md={6}>
                            <h5>Can I trade forex from Pakistan?</h5>
                            <p>Yes. Many global brokers like OctaFX, Exness, and FBS allow forex trading from Pakistan with local deposit methods.</p>
                        </Col>
                        <Col md={6}>
                            <h5>Is forex trading legal in Pakistan?</h5>
                            <p>Trading forex through international brokers is allowed, but not regulated by SECP. Always research before investing.</p>
                        </Col>
                    </Row>

                    {/* CTA */}
                    <div className="text-center text-white p-5 rounded shadow" style={{background:"#3B7F84"}}>
                        <h3>Start Trading Currencies Today</h3>
                        <p className="mb-3">Compare the best forex brokers, practice on demo, and grow your skills on Breefa.</p>
                        <Button variant="light">Compare Brokers</Button>
                    </div>
                </Container>
            </div>
        </>
    )
}
