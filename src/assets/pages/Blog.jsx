import React from 'react'
import { Container, Row, Col, Card, Form, ListGroup, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Blog() {
const blogData = [
  {
    title: "Best Stock & ETF Strategies in 2025",
    image: "/images/1.jpg",
    description: "Explore the top-performing stock and ETF strategies that traders are using to maximize returns this year...",
    category: "Stock & ETFs",
    slug: "stock-etf-strategies-2025",
  },
  {
    title: "Forex Trading Secrets for Consistent Profit",
    image: "/images/2.jpg",
    description: "Discover insider tips and risk management techniques for mastering the Forex market...",
    category: "Forex",
    slug: "forex-trading-secrets",
  },
  {
    title: "How to Pick the Right Mutual Funds in Pakistan",
    image: "/images/3.jpg",
    description: "Learn how to analyze and choose the best-performing mutual funds for your portfolio...",
    category: "Funds",
    slug: "choosing-mutual-funds",
  },
  {
    title: "Beginner’s Guide to Investing in Bonds",
    image: "/images/4.jpg",
    description: "Understand the types of bonds and how to use them to stabilize your investment portfolio...",
    category: "Bonds",
    slug: "bonds-investment-guide",
  },
  {
    title: "Top Options Trading Strategies for 2025",
    image: "/images/5.jpg",
    description: "Explore call, put, and combination strategies to manage risk and profit from market moves...",
    category: "Options",
    slug: "options-trading-strategies",
  },
  {
    title: "Futures Trading: How to Hedge and Speculate",
    image: "/images/6.jpg",
    description: "Learn how futures contracts work and how traders use them to lock in prices or speculate...",
    category: "Futures",
    slug: "futures-trading-basics",
  },
  {
    title: "Crypto Investment Opportunities to Watch",
    image: "/images/7.jpg",
    description: "Analyze current crypto trends and find out which digital assets are worth watching this year...",
    category: "Crypto",
    slug: "crypto-investment-opportunities",
  },
  {
    title: "CFDs Explained: What You Need to Know",
    image: "/images/8.jpg",
    description: "Understand how Contracts for Difference work and how traders use them for leveraged exposure...",
    category: "CFDs",
    slug: "cfds-explained",
  },
];
  return (
   <>
    <section className="blog-page bg-white">
      {/* Hero Section */}
      <div className="bg-light py-4 border-bottom">
        <Container>
          <h1 className="fw-bold mb-1">Breefa Blog</h1>
        </Container>
      </div>

      {/* Blog Content Section */}
      <Container className="py-5">
        <Row>
          {/* Blog Cards Grid */}
          <Col lg={9}>
            <Row className="gy-4">
              {blogData.map((item, index) => (
                <Col xl={4} md={6} sm={12} key={index}>
                  <Card className="h-100 border-0 shadow-sm">
                    <Link to={`/blog/${item.slug}`} className="text-decoration-none text-dark">
                      <Card.Img
                        variant="top"
                        src={item.image}
                        className="rounded-top"
                        style={{ height: "220px", objectFit: "cover" }}
                      />
                      <Card.Body>
                        <small className="text-uppercase text-dark fw-semibold">{item.category}</small>
                        <Card.Title className="fs-5 fw-bold mt-2">{item.title}</Card.Title>
                        <Card.Text className="text-muted small mb-2">
                          {item.description.substring(0, 100)}...
                        </Card.Text>
                        <span className="text-dark small fw-semibold">Read More →</span>
                      </Card.Body>
                    </Link>
                  </Card>
                </Col>
              ))}
            </Row>
            <div className="text-center mt-4">
              <Button variant="" className="px-4 py-2 text-light" style={{background:"#3B7F84"}}>Load More</Button>
            </div>
          </Col>

          {/* Sidebar */}
          <Col lg={3} className="mt-5 mt-lg-0">
            {/* Search */}
            <Card className="mb-4 shadow-sm">
              <Card.Body>
                <Card.Title className="fw-bold mb-3">Search</Card.Title>
                <Form.Control type="text" placeholder="Search blog..." />
              </Card.Body>
            </Card>

            {/* Categories */}
            <Card className="mb-4 shadow-sm">
              <Card.Body>
                <Card.Title className="fw-bold mb-3">Categories</Card.Title>
                <ListGroup variant="flush">
                  <ListGroup.Item>Stock & ETFs</ListGroup.Item>
                  <ListGroup.Item>Forex</ListGroup.Item>
                  <ListGroup.Item>Funds</ListGroup.Item>
                  <ListGroup.Item>Bonds</ListGroup.Item>
                  <ListGroup.Item>Options</ListGroup.Item>
                  <ListGroup.Item>Futures</ListGroup.Item>
                  <ListGroup.Item>Crypto</ListGroup.Item>
                  <ListGroup.Item>CFDs</ListGroup.Item>
                </ListGroup>
              </Card.Body>
            </Card>

            {/* Subscribe */}
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title className="fw-bold mb-3">Subscribe</Card.Title>
                <Form>
                  <Form.Control type="email" placeholder="Enter your email" className="mb-2" />
                  <Button type="submit" className="w-100">Subscribe</Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
   
   </>
  )
}
