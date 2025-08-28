import React, { useState } from "react";
import { NavDropdown, Modal, Button, Container, Row, Col, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function AiStep() {
    const [show, setShow] = useState(false);

    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);

    return (
        <>
           
            <Modal
                show={show}
                onHide={handleClose}
                centered
                size="lg"
                backdrop="static"
                keyboard={false}
            >
                <Modal.Body>
                    <Container fluid>
                        <Row>
                            {/* Left Section */}
                            <Col lg={8} className="border-end pe-4">
                                <h5>AI Interaction</h5>
                                <p>This section can be used to interact with AI in multiple ways.</p>
                                <div className="d-flex gap-2 mt-4">
                                    <Button variant="primary">Ask Question</Button>
                                    <Button variant="success">Generate Idea</Button>
                                    <Button variant="warning">Summarize</Button>
                                </div>
                            </Col>

                            {/* Right Section */}
                            <Col lg={4} className="ps-4">
                                <Form.Group>
                                    <Form.Label>+ New Chat</Form.Label>
                                    <Form.Control type="text" placeholder="Start a new chat..." />
                                </Form.Group>
                                <div className="mt-4 text-center">
                                    <img src="images/ai-logo.png" alt="AI Logo" className="img-fluid mb-2" style={{ maxWidth: "60px" }} />
                                    <h6>Asked AI</h6>
                                    <p className="small text-muted">Get quick responses to your questions with our smart assistant.</p>
                                </div>
                            </Col>
                        </Row>
                    </Container>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="" onClick={handleClose}>Close</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default AiStep;
