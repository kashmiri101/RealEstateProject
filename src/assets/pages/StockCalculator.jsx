import React from 'react'
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

function StockCalculator() {
    return (
        <>
            <div className="py-5" style={{ background: "linear-gradient(to right, #e0f7e0, #fff6e5, #e6f2ff)" }}>
                <Container>
                    <Row className="align-items-center">
                        {/* Left: Form Card */}
                        <Col lg={6} md={6} sm={12} col={12}>
                            <div
                                className="p-4 rounded shadow-sm"
                                style={{ backgroundColor: "white", maxWidth: "100%", border: "1px solid #eee" }}
                            >
                                <Form>
                                    <Row className="align-items-center mb-3">
                                        <Col>
                                            <Form.Label className="mb-1" style={{ fontSize: "14px" }}>
                                                Amount <sup style={{ color: "#796efb" }}>⭘</sup>
                                            </Form.Label>
                                            <div className="d-flex">
                                                <Form.Control placeholder="" />
                                                <span
                                                    className="px-2 d-flex align-items-center"
                                                    style={{
                                                        background: "#f5f5f5",
                                                        border: "1px solid #ced4da",
                                                        borderLeft: "none",
                                                        borderRadius: "0 5px 5px 0",
                                                        fontSize: "14px",
                                                    }}
                                                >
                                                    USD
                                                </span>
                                            </div>
                                        </Col>

                                        <Col>
                                            <Form.Label className="mb-1" style={{ fontSize: "14px" }}>
                                                Stock <sup style={{ color: "#796efb" }}>⭘</sup>
                                            </Form.Label>
                                            <Form.Select>
                                                <option>Select Stock</option>
                                            </Form.Select>
                                        </Col>

                                        <Col>
                                            <Form.Label className="mb-1" style={{ fontSize: "14px" }}>
                                                Stock Price <sup style={{ color: "#796efb" }}>⭘</sup>
                                            </Form.Label>
                                            <div className="d-flex align-items-center" style={{ fontSize: "14px" }}>
                                                <span className="me-2">-</span>
                                                <span>USD</span>
                                            </div>
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Col className="text-end">
                                            <Button
                                                style={{
                                                    backgroundColor: "#d5d2ff",
                                                    border: "none",
                                                    color: "#000",
                                                    fontWeight: "500",
                                                    width: "160px",
                                                    borderRadius: "8px",
                                                }}
                                            >
                                                Calculator
                                            </Button>
                                        </Col>
                                    </Row>
                                </Form>
                            </div>
                        </Col>

                        {/* Right: Text Content */}
                        <Col lg={6} md={12} className="mt-4 mt-lg-0">
                            <h3 className="fw-bold">Stock Fee Calculator</h3>
                            <p style={{ fontSize: "14px", lineHeight: "1.8", color: "#333" }}>
                                Don’t Want To Compare The Trading Fees Of Brokers One By One?
                                Use This Brokerage Fee Calculator To Easily See And Compare
                                What The Commission Fee Of A Specific Stock Trade Would Be At
                                Different Brokers. Get The Ranking Of The Brokers According To
                                The Fees Charged, Starting With The Cheapest.
                            </p>
                        </Col>
                    </Row>
                </Container>
            </div>

        </>
    )
}
export default StockCalculator;
