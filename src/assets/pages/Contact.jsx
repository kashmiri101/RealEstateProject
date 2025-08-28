import React, { useState, useRef } from 'react';
import { FaPhoneAlt, FaLocationArrow, FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { FaGooglePlay, FaApple } from 'react-icons/fa';
import { FaChartLine, FaGlobe, FaBalanceScale, FaBookOpen } from 'react-icons/fa';


export default function ContactTopSection() {
    const locations = [
        {
            city: 'Lahore',
            type: 'Head Office',
            address1: 'Pearl One, 94-B/1, MM Alam Road, Gulberg III, Lahore, Pakistan',
            phone: '0800 Zameen (92633)',
            directionsLink: 'https://goo.gl/maps/example1',
            callLink: 'tel:+92080092633',
        },
        {
            city: 'Lahore',
            type: 'Operational Team',
            address1: 'New Auriga Shopping Mall, Main Blvd, Block G Gulberg 2, Lahore,  Pakistan',
            phone: '0800 Zameen (92633)',
            directionsLink: 'https://goo.gl/maps/example2',
            callLink: 'tel:+92080092633',
        },
        {
            city: 'Karachi',
            type: 'Office',
            address1: '4th Floor, Nice Trade Orbit (NTO Building), Razi Road, PECHS, Shahrah-e-Faisal',
            phone: '+92 21 34370590',
            directionsLink: 'https://goo.gl/maps/example3',
            callLink: 'tel:+922134370590',
        },
        {
            city: 'Islamabad',
            type: 'Head Office',
            address1: 'IFC Building 5-A, Constitution Avenue, F-5/1, Islamabad',
            phone: '+92 51 5707326',
            directionsLink: 'https://goo.gl/maps/example4',
            callLink: 'tel:+92515707326',
        },
    ];

    const sliderRef = useRef(null);

    const scrollLeft = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({ left: -320, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({ left: 320, behavior: 'smooth' });
        }
    };

    // section 6//

    const exploreItems = [
        {
            icon: <FaChartLine size={32} className="text-primary" />,
            title: 'Compare Brokers',
            desc: 'Find the right broker for your trading needs.',
            bg: 'bg-white',
        },
        {
            icon: <FaGlobe size={32} className="text-success" />,
            title: 'Global Markets',
            desc: 'Explore brokers offering access to international markets.',
            bg: 'bg-white',
        },
        {
            icon: <FaBalanceScale size={32} className="text-warning" />,
            title: 'Regulated Platforms',
            desc: 'Browse platforms that follow global regulations.',
            bg: 'bg-white',
        },
        {
            icon: <FaBookOpen size={32} className="text-danger" />,
            title: 'Trading Education',
            desc: 'Learn trading strategies and broker comparisons.',
            bg: 'bg-white',
        },
    ];

    // contact form API integration code 
    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [responseMsg, setResponseMsg] = useState("");

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setResponseMsg("");

        try {
            const response = await fetch("https://api.breefa.com/api/contact-submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setResponseMsg("Message sent successfully!");
                setFormData({
                    fullname: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: "",
                });
            } else {
                setResponseMsg(data.message || "Failed to send message.");
            }
        } catch (error) {
            setResponseMsg("Something went wrong. Please try again later.");
            console.error("Contact form submit error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };


    return (

        <>
            {/* section 1  */}
            <section>
                <div style={{ backgroundColor: '#ffffff', padding: '60px 0' }}>
                    <Container>
                        <Row className="align-items-center">
                            {/* Left: Text & Form */}
                            <Col lg={12} className="mb-5 mb-lg-0">
                                <h2 className="fw-bold mb-3" style={{ fontSize: '32px' }}>
                                    Let’s Talk About Everything
                                </h2>
                                <p className="text-muted mb-4" style={{ fontSize: '16px', lineHeight: '1.8' }}>
                                    Breefa is here to help. Whether you’re a property owner, investor, or just curious, our team is ready to support you.
                                </p>

                                <Form onSubmit={handleSubmit}>
                                    <Row className="mb-3">
                                        <Col md={6}>
                                            <Form.Group controlId="fullname">
                                                <Form.Control
                                                    type="text"
                                                    placeholder="Full Name"
                                                    className="rounded-0 shadow-none"
                                                    value={formData.fullname}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group controlId="email">
                                                <Form.Control
                                                    type="email"
                                                    placeholder="Email"
                                                    className="rounded-0 shadow-none"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>

                                    <Row className="mb-3">
                                        <Col md={6}>
                                            <Form.Group controlId="phone">
                                                <Form.Control
                                                    type="text"
                                                    placeholder="Phone Number"
                                                    className="rounded-0 shadow-none"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group controlId="subject">
                                                <Form.Control
                                                    type="text"
                                                    placeholder="Subject"
                                                    className="rounded-0 shadow-none"
                                                    value={formData.subject}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>

                                    <Form.Group className="mb-3" controlId="message">
                                        <Form.Control
                                            as="textarea"
                                            rows={4}
                                            placeholder="Message"
                                            className="rounded-0 shadow-none"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>

                                    <Button
                                        variant="success"
                                        className="px-5 py-2 rounded-0 fw-semibold"
                                        style={{ background: "#3B7F84" }}
                                        type="submit"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? "Submitting..." : "Submit"}
                                    </Button>

                                    {responseMsg && (
                                        <div className="mt-3 fw-semibold" style={{ color: "#3B7F84" }}>
                                            {responseMsg}
                                        </div>
                                    )}
                                </Form>
                            </Col>


                        </Row>
                    </Container>
                </div>
            </section>

            {/* section 2 */}
            <section style={{ padding: '40px 0' }}>
                <Container>
                    <div
                        className="d-flex align-items-center justify-content-between flex-column flex-md-row rounded-4 px-4 py-4"
                        style={{ backgroundColor: '#f0f9ff' }}
                    >
                        <div style={{ maxWidth: '700px' }}>
                            <h5 className="fw-bold mb-3">
                                Need extra help? Chat With Our Agent!
                            </h5>
                            <p style={{ color: '#6c757d', marginBottom: '20px', fontSize: '15px' }}>
                                Breefa.com offers chat support to help you navigate our platform more easily.
                                Whether you need help with posting, buying, or managing your account — our team is just one click away!
                            </p>
                            <Button variant="success" className="fw-semibold px-4 py-2" style={{ background: "#3B7F84" }}>
                                Get Started
                            </Button>
                        </div>

                        <div className="mt-4 mt-md-0">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/4712/4712100.png"
                                alt="Support Agent"
                                style={{ width: '120px', height: '120px' }}
                            />
                        </div>
                    </div>
                </Container>
            </section>

            {/* section 3  */}
            <section style={{ backgroundColor: '#fff', padding: '60px 0' }}>
                <Container>
                    <Row className="g-4">
                        {/* Agent Card */}
                        <Col md={6}>
                            <Card className="p-4 d-flex flex-row align-items-center justify-content-between rounded-4 shadow-sm border-0 agent-dev-card">
                                <div style={{ maxWidth: '70%' }}>
                                    <h5 className="fw-bold text-dark mb-3">Find an Brokers</h5>
                                    <p className="text-muted mb-4" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                                        Need help buying, selling, or renting? Our professional Breefa agents are just one click away.
                                    </p>
                                    <Button href="/TopBrokers" variant="success" className="fw-semibold px-4 py-2 text-light" style={{ background: "#3B7F84" }}>
                                        Get Started
                                    </Button>
                                </div>
                                <img
                                    src="https://cdn-icons-png.flaticon.com/512/4140/4140037.png"
                                    alt="Agent"
                                    style={{ width: '80px', height: '80px' }}
                                />
                            </Card>
                        </Col>

                        {/* Developer Card */}
                        <Col md={6}>
                            <Card className="p-4 d-flex flex-row align-items-center justify-content-between rounded-4 shadow-sm border-0 agent-dev-card">
                                <div style={{ maxWidth: '70%' }}>
                                    <h5 className="fw-bold text-dark mb-3">Find Titinium Agencies</h5>
                                    <p className="text-muted mb-4" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                                        Find top Brokers on <a href="" className='text-decoration-none text-dark fw-bold'>Breefa.com</a> and discover upcoming Stocks for investment.
                                    </p>
                                    <Button href="/BrokerReviews" variant="" className="fw-semibold px-4 py-2 text-light" style={{ background: "#3B7F84" }}>
                                        Get Started
                                    </Button>
                                </div>
                                <img
                                    src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
                                    alt="Developer"
                                    style={{ width: '80px', height: '80px' }}
                                />
                            </Card>
                        </Col>
                    </Row>
                </Container>

                <style>{`
        .agent-dev-card {
          transition: all 0.3s ease;
        }
        .agent-dev-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);
        }
      `}</style>
            </section>

            {/* section 4  */}
            <section className="explore-more-section py-5" style={{ backgroundColor: '#F8F9FA' }}>
                <Container>
                    <h4 className="mb-4 fw-bold" style={{ fontSize: '1.5rem' }}>Explore More On Breefa</h4>
                    <Row>
                        {exploreItems.map((item, index) => (
                            <Col key={index} lg={3} md={6} sm={12} className="mb-4">
                                <Card
                                    className={`border-0 rounded-4 p-4 shadow-sm h-100 ${item.bg}`}
                                    style={{ transition: '0.3s', cursor: 'pointer' }}
                                >
                                    <div className="mb-3">{item.icon}</div>
                                    <h6 className="fw-bold mb-2">{item.title}</h6>
                                    <p className="text-muted small mb-0">{item.desc}</p>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* section 5 */}
            <section className="get-app-section py-5" style={{ backgroundColor: '#F5F7FA' }}>
                <Container>
                    <Row className="align-items-center">
                        {/* Left text content */}
                        <Col md={6} className="mb-4 mb-md-0">
                            <h2 className="mb-3" style={{ fontWeight: '700', fontSize: '2rem', color: '#111' }}>
                                Get the Breefa App
                            </h2>
                            <p className="mb-4" style={{ fontSize: '1.1rem', color: '#555' }}>
                                Stay connected on the go! Download the Breefa app and explore properties, contact agents, and manage your listings anytime, anywhere.
                            </p>

                            <div className="d-flex gap-3">
                                <Button
                                    href="#"
                                    target="_blank"
                                    variant="dark"
                                    className="d-flex align-items-center gap-2 px-4 py-2"
                                    style={{ borderRadius: '8px', fontWeight: '600' }}
                                >
                                    <FaGooglePlay size={24} />
                                    Google Play
                                </Button>

                                <Button
                                    href="#"
                                    target="_blank"
                                    variant="dark"
                                    className="d-flex align-items-center gap-2 px-4 py-2"
                                    style={{ borderRadius: '8px', fontWeight: '600' }}
                                >
                                    <FaApple size={24} />
                                    App Store
                                </Button>
                            </div>
                        </Col>

                        {/* Right side: Large App Icons instead of image */}
                        <Col md={6} className="text-center d-flex justify-content-center">
                            <div style={{ fontSize: '10rem', color: '#555' }}>
                                <FaGooglePlay style={{ marginRight: '2rem' }} />
                                <FaApple />
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>


        </>

    );
}
