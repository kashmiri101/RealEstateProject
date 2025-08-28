import React, { useState } from "react";
import {
    Navbar,
    Container,
    Nav,
    NavDropdown,
    Button,
    Modal,
    Row,
    Col,
    Form,
} from "react-bootstrap";
import { FaSearch, FaUser } from "react-icons/fa";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faGoogle } from '@fortawesome/free-brands-svg-icons';
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
    const [showModal, setShowModal] = useState(false);
    const handleShow = () => setShowModal(true);
    const handleClose = () => setShowModal(false);

    const [showLogin, setShowLogin] = useState(false);
    const handleLoginShow = () => setShowLogin(true);
    const handleLoginClose = () => setShowLogin(false);

    const [show, setShow] = useState(false);
    const [language, setLanguage] = useState('English (Original)');
    const [country, setCountry] = useState('Pakistan');

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     alert(`Language: ${language}\nCountry: ${country}`);
    //     setShow(false);
    // };

    const [showSignup, setShowSignup] = useState(false);

    const handleSignupShow = () => setShowSignup(true);
    const handleSignupClose = () => setShowSignup(false);


    // Signup Api integration code


    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });


    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            console.log("Sending data to API:", {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                confirm_password: formData.confirmPassword,
            });
            const response = await fetch("https://api.breefa.com/api/sign-up", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    name: formData.name.trim(),
                    email: formData.email.trim(),
                    password: formData.password.trim(),
                    confirm_password: formData.confirmPassword.trim(), // ✅ Add this line
                })
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess("Account created successfully!");
                setFormData({ name: "", email: "", password: "", confirmPassword: "" });
            } else {
                // Show backend message
                setError(data?.message || "Signup failed.");
                console.error("API error:", data);
            }
        } catch (err) {
            setError("Error connecting to the server.");
            console.error("Network error:", err);
        }
    };

    // Login API integration code 

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const [loginError, setLoginError] = useState("");
    const [loginSuccess, setLoginSuccess] = useState("");

    const handleLoginChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setLoginError("");
        setLoginSuccess("");

        try {
            const response = await fetch("https://api.breefa.com/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    email: loginData.email.trim(),
                    password: loginData.password.trim()
                })
            });

            const data = await response.json();

            if (response.ok) {
                setLoginSuccess("Login successful!");
                console.log("Login Response:", data);

                // Optional: Save token/user
                // localStorage.setItem("token", data.token);

                handleLoginClose(); // close the modal
            } else {
                setLoginError(data?.message || "Invalid email or password.");
            }
        } catch (err) {
            console.error("Login Error:", err);
            setLoginError("Network error. Please try again.");
        }
    };



    const handleShowModal = (e) => {
        e.preventDefault(); // prevent page navigation
        setShowModal(true);
    };

    const handleCloseModal = () => setShowModal(false);




    return (
        <>
            {/* Top Navbar */}
            <Navbar className="top-navbar" expand="lg">
                <Container>
                    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <a
                        href="/"
                        className="navbar-brand d-flex align-items-center text-white text-decoration-none"
                    >
                        <img
                            src="/images/logo.png"
                            alt="Logo"
                            className="img-fluid w-50"
                            style={{ objectFit: "contain" }}
                        />
                    </a>
                    <Navbar.Collapse id="responsive-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link as={Link} to="/">Home</Nav.Link>
                            <Nav.Link as={Link} to="/About">About Us</Nav.Link>
                            <Nav.Link as={Link} to="/Tradetype" onClick={handleShowModal}>
                                Trade Type
                            </Nav.Link>

                            <Modal show={showModal} onHide={handleCloseModal} centered>
                                <Modal.Header closeButton>
                                    <Modal.Title>Trade Type</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                    <Nav.Link as={Link} to="/StockMarket" className="fs-5">Stock Market</Nav.Link>
                                    <Nav.Link as={Link} to="/Commodities" className="fs-5">Commodities</Nav.Link>
                                    <Nav.Link as={Link} to="/Forex" className="fs-5">Forex(Foreign Exchange)</Nav.Link>
                                    <Nav.Link as={Link} to="/Crypto" className="fs-5">Cryptocurrencies</Nav.Link>
                                    <Nav.Link as={Link} to="/Derivatives" className="fs-5">Derivatives</Nav.Link>
                                    <Nav.Link as={Link} to="/Bonds" className="fs-5">Bonds</Nav.Link>
                                    <Nav.Link as={Link} to="/Digital" className="fs-5">Digital & Web Assets</Nav.Link>
                                    <Nav.Link as={Link} to="/Collectibles" className="fs-5">Collectibles</Nav.Link>
                                    <Nav.Link as={Link} to="/Emerging" className="fs-5">Other Emerging Assets</Nav.Link>
                                </Modal.Body>
                                <Modal.Footer>
                                    <Button variant="secondary" onClick={handleCloseModal}>
                                        Close
                                    </Button>
                                </Modal.Footer>
                            </Modal>
                            <Nav.Link as={Link} to="/TopBrokers">Top Broker</Nav.Link>
                            <Nav.Link as={Link} to="/BrokerReviews">BrokerReviews</Nav.Link>
                            <Nav.Link as={Link} to="/AddPost">Add Posting</Nav.Link>
                        </Nav>

                        <div className="d-flex align-items-center gap-3">
                            {/* Your Custom Login Button */}
                            <Button
                                variant="light"
                                className="btn btn-sm px-3 rounded-0"
                                style={{ background: "#C2EDCE" }}
                                onClick={handleLoginShow}
                            >
                                Login
                            </Button>

                            {/* Login Modal */}
                            <Modal show={showLogin} onHide={handleLoginClose} centered>
                                <Modal.Header closeButton>
                                    <Modal.Title className="fw-bold">Login</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                    <div className="p-4" style={{ maxWidth: '400px', margin: '0 auto' }}>
                                        <div className="text-center mb-4">
                                            <img src="/images/logo.png" alt="Logo" style={{ height: 80 }} /> {/* Optional: replace with your logo path */}
                                            <h3 className="fw-bold mt-3">
                                                Log in to <span className="text-warning">Breefa</span>
                                            </h3>
                                        </div>

                                        <div className="d-grid gap-2 mb-3">
                                            <Button variant="light" className="border d-flex align-items-center justify-content-center gap-2">
                                                <FontAwesomeIcon icon={faGoogle} /> Log in with Google
                                            </Button>
                                            <Button variant="light" className="border d-flex align-items-center justify-content-center gap-2">
                                                <FontAwesomeIcon icon={faFacebookF} /> Log in with Facebook
                                            </Button>
                                        </div>

                                        <Form onSubmit={handleLoginSubmit}>
                                            <Form.Group className="mb-3" controlId="formEmail">
                                                <Form.Label>Email</Form.Label>
                                                <Form.Control
                                                    type="email"
                                                    name="email"
                                                    value={loginData.email}
                                                    onChange={handleLoginChange}
                                                    className="shadow-none"
                                                    placeholder="Enter your email"
                                                    required
                                                />
                                            </Form.Group>

                                            <Form.Group className="mb-3" controlId="formPassword">
                                                <Form.Label>Password</Form.Label>
                                                <Form.Control
                                                    type="password"
                                                    name="password"
                                                    value={loginData.password}
                                                    onChange={handleLoginChange}
                                                    className="shadow-none"
                                                    placeholder="Enter your password"
                                                    required
                                                />
                                            </Form.Group>

                                            {loginError && <div className="text-danger mb-3">{loginError}</div>}
                                            {loginSuccess && <div className="text-success mb-3">{loginSuccess}</div>}

                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <Form.Check type="checkbox" label="Remember me" />
                                                <a href="#" className="text-primary text-decoration-none small">Forgot your password?</a>
                                            </div>

                                            <Button
                                                type="submit"
                                                className="w-100"
                                                style={{ backgroundColor: '#3B7F84', borderColor: '#0052CC' }}
                                            >
                                                Log in
                                            </Button>
                                        </Form>


                                        <div className="text-center mt-3">
                                            <small>
                                                You don’t have an account yet? <a
                                                    href="#"
                                                    className="text-primary"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        handleSignupShow(); // this shows the signup modal
                                                    }}
                                                >
                                                    Sign up
                                                </a>

                                            </small>
                                        </div>
                                    </div>
                                </Modal.Body>
                            </Modal>


                            {/* Sign Up Link */}
                            <span
                                className="fw-semibold"
                                style={{ cursor: "pointer" }}
                                onClick={handleSignupShow}
                            >
                                Sign Up
                            </span>

                            {/* Signup Modal */}
                            <Modal show={showSignup} onHide={handleSignupClose} centered>
                                <Modal.Header closeButton>
                                    <Modal.Title className="fw-bold">Create Your Account</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>
                                    <div className="p-3" style={{ maxWidth: '420px', margin: '0 auto' }}>
                                        <div className="text-center mb-4">
                                            <img src="/images/logo.png" alt="Logo" style={{ height: 60 }} />
                                            <h3 className="fw-bold mt-3">
                                                Welcome to <span className="text-warning">Breefa</span>
                                            </h3>
                                        </div>

                                        {/* Social Buttons */}
                                        <div className="d-grid gap-2 mb-4">
                                            <Button variant="light" className="border d-flex align-items-center justify-content-center gap-2">
                                                <FontAwesomeIcon icon={faGoogle} /> Register with Google
                                            </Button>
                                            <Button variant="light" className="border d-flex align-items-center justify-content-center gap-2">
                                                <FontAwesomeIcon icon={faFacebookF} /> Register with Facebook
                                            </Button>
                                        </div>

                                        {/* Form Fields */}
                                        <Form onSubmit={handleSubmit}>
                                            <Form.Group className="mb-3" controlId="formName">
                                                <Form.Label className="fw-semibold">Name</Form.Label>
                                                <Form.Control
                                                    type="text"
                                                    placeholder="Enter your name"
                                                    className="shadow-none"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                />
                                            </Form.Group>

                                            <Form.Group className="mb-3" controlId="formEmail">
                                                <Form.Label className="fw-semibold">Email</Form.Label>
                                                <Form.Control
                                                    type="email"
                                                    placeholder="Enter your email"
                                                    className="shadow-none"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                />
                                            </Form.Group>

                                            <Form.Group className="mb-3" controlId="formPassword">
                                                <Form.Label className="fw-semibold">Password</Form.Label>
                                                <Form.Control
                                                    type="password"
                                                    placeholder="Enter your password"
                                                    className="shadow-none"
                                                    name="password"
                                                    value={formData.password}
                                                    onChange={handleChange}
                                                />
                                            </Form.Group>

                                            <Form.Group className="mb-3" controlId="formConfirmPassword">
                                                <Form.Label className="fw-semibold">Confirm Password</Form.Label>
                                                <Form.Control
                                                    type="password"
                                                    placeholder="Confirm your password"
                                                    className="shadow-none"
                                                    name="confirmPassword"
                                                    value={formData.confirmPassword}
                                                    onChange={handleChange}
                                                />
                                            </Form.Group>

                                            {error && <div className="text-danger mb-3">{error}</div>}
                                            {success && <div className="text-success mb-3">{success}</div>}

                                            <Button
                                                type="submit"
                                                className="w-100"
                                                style={{ backgroundColor: "#3B7F84", borderColor: "#0052CC" }}
                                            >
                                                Register
                                            </Button>
                                        </Form>


                                        {/* Footer Text */}
                                        <div className="text-center mt-3">
                                            <small>
                                                Already have an account?{' '}
                                                <a
                                                    href="#"
                                                    className="text-primary text-decoration-none"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        handleLoginShow();
                                                    }}
                                                >
                                                    Log in
                                                </a>
                                            </small>
                                        </div>
                                    </div>
                                </Modal.Body>
                            </Modal>
                        </div>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            {/* Bottom Navbar */}
            <Navbar className="bottom-navbar" expand={false}>
                <Container className="d-flex flex-column flex-lg-row justify-content-between align-items-start align-items-lg-center py-2">
                    <Nav className="navbar-nav d-flex flex-row gap-3">
                        {/* <NavDropdown title="Add Product" id="add-posting-dropdown">
                            <NavDropdown.Item as={Link} to="#">
                                Product 1
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="#">
                                Product 2
                            </NavDropdown.Item>
                        </NavDropdown> */}
                        <Nav.Link as={Link} to="/Contact">Contact Us</Nav.Link>
                        <Nav.Link as={Link} to="/Blog">Blog</Nav.Link>


                        {/* <NavDropdown title="More" id="tool-dropdown">
                            <NavDropdown.Item as={Link} to="#">
                                Find my broker
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/CompareBrokers">
                                Compare Brokers
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/PortfolioTracker">
                                Portfolio Tracker
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="#">
                                Compare 2 brokers
                            </NavDropdown.Item>
                            <NavDropdown.Item as="button" onClick={handleShow}>
                                Ai Smith
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/StockCalculator">
                                Stock fee calculator
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/FAQ">
                                FAQ
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="#">
                                Fx fee calculator
                            </NavDropdown.Item>
                        </NavDropdown> */}
                    </Nav>

                    <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
                        <FaSearch />
                        <Link to="/profile" className="text-dark">
                            <FaUser size={20} style={{ cursor: 'pointer' }} />
                        </Link>
                        <div
                            className="d-flex align-items-center gap-1"
                            onClick={() => setShow(true)}
                            style={{ cursor: 'pointer' }}
                        >
                            <img
                                src="https://flagcdn.com/w40/pk.png"
                                alt="Pakistan Flag"
                                width="25"
                                height="20"
                                className="rounded"
                            />
                            <span>EN</span>
                        </div>

                        {/* Modal */}
                        <Modal
                            show={show}
                            onHide={() => setShow(false)}
                            centered
                            dialogClassName="rounded-4"
                        >
                            <Modal.Body className="p-4">
                                <h5 className="fw-bold">Select language & location</h5>

                                {/* Language Section */}
                                <div className="mt-4">
                                    <Form.Label className="fw-semibold mb-1">Select your language</Form.Label>
                                    <div className="text-muted small mb-2">
                                        The website is in English by default. Other languages are available with AI translation.
                                    </div>
                                    <Form.Select
                                        className="py-2 rounded-3"
                                        value={language}
                                        onChange={(e) => setLanguage(e.target.value)}
                                    >
                                        <option>English (Original)</option>
                                        <option>Afrikaans</option>
                                        <option>Albanian</option>
                                        <option>Amharic</option>
                                        <option>Arabic</option>
                                        <option>Armenian</option>
                                        <option>Assamese</option>
                                        <option>Azerbaijani</option>
                                        <option>Basque</option>
                                        <option>Belarusian</option>
                                        <option>Bengali</option>
                                        <option>Bosnian</option>
                                        <option>Bulgarian</option>
                                        <option>Burmese</option>
                                        <option>Catalan</option>
                                        <option>Cebuano</option>
                                        <option>Chichewa</option>
                                        <option>Chinese (Mandarin)</option>
                                        <option>Corsican</option>
                                        <option>Croatian</option>
                                        <option>Czech</option>
                                        <option>Danish</option>
                                        <option>Dari</option>
                                        <option>Divehi (Dhivehi / Maldivian)</option>
                                        <option>Dutch</option>
                                        <option>Dzongkha</option>
                                        <option>English</option>
                                        <option>Esperanto</option>
                                        <option>Estonian</option>
                                        <option>Ewe</option>
                                        <option>Filipino</option>
                                        <option>Finnish</option>
                                        <option>French</option>
                                        <option>Frisian</option>
                                        <option>Galician</option>
                                        <option>Georgian</option>
                                        <option>German</option>
                                        <option>Greek</option>
                                        <option>Gujarati</option>
                                        <option>Haitian Creole</option>
                                        <option>Hausa</option>
                                        <option>Hawaiian</option>
                                        <option>Hebrew</option>
                                        <option>Hindi</option>
                                        <option>Hmong</option>
                                        <option>Hungarian</option>
                                        <option>Icelandic</option>
                                        <option>Igbo</option>
                                        <option>Ilocano</option>
                                        <option>Indonesian</option>
                                        <option>Irish</option>
                                        <option>Italian</option>
                                        <option>Japanese</option>
                                        <option>Javanese</option>
                                        <option>Kannada</option>
                                        <option>Kazakh</option>
                                        <option>Khmer</option>
                                        <option>Kinyarwanda</option>
                                        <option>Korean</option>
                                        <option>Kurdish (Kurmanji & Sorani)</option>
                                        <option>Kyrgyz</option>
                                        <option>Lao</option>
                                        <option>Latin</option>
                                        <option>Latvian</option>
                                        <option>Lithuanian</option>
                                        <option>Luxembourgish</option>
                                        <option>Macedonian</option>
                                        <option>Malagasy</option>
                                        <option>Malay</option>
                                        <option>Malayalam</option>
                                        <option>Maltese</option>
                                        <option>Maori</option>
                                        <option>Marathi</option>
                                        <option>Mongolian</option>
                                        <option>Montenegrin</option>
                                        <option>Nepali</option>
                                        <option>Norwegian</option>
                                        <option>Nyanja</option>
                                        <option>Odia (Oriya)</option>
                                        <option>Oromo</option>
                                        <option>Pashto</option>
                                        <option>Persian (Farsi)</option>
                                        <option>Polish</option>
                                        <option>Portuguese</option>
                                        <option>Punjabi</option>
                                        <option>Quechua</option>
                                        <option>Romanian</option>
                                        <option>Russian</option>
                                        <option>Samoan</option>
                                        <option>Sanskrit</option>
                                        <option>Scottish Gaelic</option>
                                        <option>Serbian</option>
                                        <option>Sesotho</option>
                                        <option>Shona</option>
                                        <option>Sindhi</option>
                                        <option>Sinhala</option>
                                        <option>Slovak</option>
                                        <option>Slovenian</option>
                                        <option>Somali</option>
                                        <option>Spanish</option>
                                        <option>Sundanese</option>
                                        <option>Swahili</option>
                                        <option>Swedish</option>
                                        <option>Tajik</option>
                                        <option>Tamil</option>
                                        <option>Tatar</option>
                                        <option>Telugu</option>
                                        <option>Thai</option>
                                        <option>Tigrinya</option>
                                        <option>Tswana</option>
                                        <option>Turkish</option>
                                        <option>Turkmen</option>
                                        <option>Ukrainian</option>
                                        <option>Urdu</option>
                                        <option>Uyghur</option>
                                        <option>Uzbek</option>
                                        <option>Vietnamese</option>
                                        <option>Visayan</option>
                                        <option>Welsh</option>
                                        <option>Wolof</option>
                                        <option>Xhosa</option>
                                        <option>Yiddish</option>
                                        <option>Yoruba</option>
                                        <option>Zulu</option>
                                    </Form.Select>
                                </div>

                                {/* Country Section */}
                                <div className="mt-4">
                                    <Form.Label className="fw-semibold mb-1">Select your country</Form.Label>
                                    <div className="text-muted small mb-2">
                                        Select your country of residence to see available brokers and get personalized recommendations.
                                    </div>
                                    <Form.Select
                                        className="py-2 rounded-3"
                                        value={country}
                                        onChange={(e) => setCountry(e.target.value)}
                                    >
                                        <option>Afghanistan</option>
                                        <option>Albania</option>
                                        <option>Algeria</option>
                                        <option>Andorra</option>
                                        <option>Angola</option>
                                        <option>Antigua and Barbuda</option>
                                        <option>Argentina</option>
                                        <option>Armenia</option>
                                        <option>Australia</option>
                                        <option>Austria</option>
                                        <option>Azerbaijan</option>

                                        <option>Bahamas</option>
                                        <option>Bahrain</option>
                                        <option>Bangladesh</option>
                                        <option>Barbados</option>
                                        <option>Belarus</option>
                                        <option>Belgium</option>
                                        <option>Belize</option>
                                        <option>Benin</option>
                                        <option>Bhutan</option>
                                        <option>Bolivia</option>
                                        <option>Bosnia and Herzegovina</option>
                                        <option>Botswana</option>
                                        <option>Brazil</option>
                                        <option>Brunei</option>
                                        <option>Bulgaria</option>
                                        <option>Burkina Faso</option>
                                        <option>Burundi</option>

                                        <option>Cabo Verde</option>
                                        <option>Cambodia</option>
                                        <option>Cameroon</option>
                                        <option>Canada</option>
                                        <option>Central African Republic</option>
                                        <option>Chad</option>
                                        <option>Chile</option>
                                        <option>China</option>
                                        <option>Colombia</option>
                                        <option>Comoros</option>
                                        <option>Congo, Democratic Republic of the</option>
                                        <option>Congo, Republic of the</option>
                                        <option>Costa Rica</option>
                                        <option>Croatia</option>
                                        <option>Cuba</option>
                                        <option>Cyprus</option>
                                        <option>Czech Republic (Czechia)</option>

                                        <option>Denmark</option>
                                        <option>Djibouti</option>
                                        <option>Dominica</option>
                                        <option>Dominican Republic</option>

                                        <option>East Timor (Timor-Leste)</option>
                                        <option>Ecuador</option>
                                        <option>Egypt</option>
                                        <option>El Salvador</option>
                                        <option>Equatorial Guinea</option>
                                        <option>Eritrea</option>
                                        <option>Estonia</option>
                                        <option>Eswatini (Swaziland)</option>
                                        <option>Ethiopia</option>

                                        <option>Fiji</option>
                                        <option>Finland</option>
                                        <option>France</option>

                                        <option>Gabon</option>
                                        <option>Gambia</option>
                                        <option>Georgia</option>
                                        <option>Germany</option>
                                        <option>Ghana</option>
                                        <option>Greece</option>
                                        <option>Grenada</option>
                                        <option>Guatemala</option>
                                        <option>Guinea</option>
                                        <option>Guinea-Bissau</option>
                                        <option>Guyana</option>

                                        <option>Haiti</option>
                                        <option>Honduras</option>
                                        <option>Hungary</option>

                                        <option>Iceland</option>
                                        <option>India</option>
                                        <option>Indonesia</option>
                                        <option>Iran</option>
                                        <option>Iraq</option>
                                        <option>Ireland</option>
                                        <option>Israel</option>
                                        <option>Italy</option>

                                        <option>Jamaica</option>
                                        <option>Japan</option>
                                        <option>Jordan</option>

                                        <option>Kazakhstan</option>
                                        <option>Kenya</option>
                                        <option>Kiribati</option>
                                        <option>Korea, North</option>
                                        <option>Korea, South</option>
                                        <option>Kosovo</option>
                                        <option>Kuwait</option>
                                        <option>Kyrgyzstan</option>

                                        <option>Laos</option>
                                        <option>Latvia</option>
                                        <option>Lebanon</option>
                                        <option>Lesotho</option>
                                        <option>Liberia</option>
                                        <option>Libya</option>
                                        <option>Liechtenstein</option>
                                        <option>Lithuania</option>
                                        <option>Luxembourg</option>

                                        <option>Madagascar</option>
                                        <option>Malawi</option>
                                        <option>Malaysia</option>
                                        <option>Maldives</option>
                                        <option>Mali</option>
                                        <option>Malta</option>
                                        <option>Marshall Islands</option>
                                        <option>Mauritania</option>
                                        <option>Mauritius</option>
                                        <option>Mexico</option>
                                        <option>Micronesia</option>
                                        <option>Moldova</option>
                                        <option>Monaco</option>
                                        <option>Mongolia</option>
                                        <option>Montenegro</option>
                                        <option>Morocco</option>
                                        <option>Mozambique</option>
                                        <option>Myanmar (Burma)</option>

                                        <option>Namibia</option>
                                        <option>Nauru</option>
                                        <option>Nepal</option>
                                        <option>Netherlands</option>
                                        <option>New Zealand</option>
                                        <option>Nicaragua</option>
                                        <option>Niger</option>
                                        <option>Nigeria</option>
                                        <option>North Macedonia</option>
                                        <option>Norway</option>

                                        <option>Oman</option>

                                        <option>Pakistan</option>
                                        <option>Palau</option>
                                        <option>Panama</option>
                                        <option>Papua New Guinea</option>
                                        <option>Paraguay</option>
                                        <option>Peru</option>
                                        <option>Philippines</option>
                                        <option>Poland</option>
                                        <option>Portugal</option>

                                        <option>Qatar</option>

                                        <option>Romania</option>
                                        <option>Russia</option>
                                        <option>Rwanda</option>

                                        <option>Saint Kitts and Nevis</option>
                                        <option>Saint Lucia</option>
                                        <option>Saint Vincent and the Grenadines</option>
                                        <option>Samoa</option>
                                        <option>San Marino</option>
                                        <option>Sao Tome and Principe</option>
                                        <option>Saudi Arabia</option>
                                        <option>Senegal</option>
                                        <option>Serbia</option>
                                        <option>Seychelles</option>
                                        <option>Sierra Leone</option>
                                        <option>Singapore</option>
                                        <option>Slovakia</option>
                                        <option>Slovenia</option>
                                        <option>Solomon Islands</option>
                                        <option>Somalia</option>
                                        <option>South Africa</option>
                                        <option>South Sudan</option>
                                        <option>Spain</option>
                                        <option>Sri Lanka</option>
                                        <option>Sudan</option>
                                        <option>Suriname</option>
                                        <option>Sweden</option>
                                        <option>Switzerland</option>
                                        <option>Syria</option>

                                        <option>Taiwan</option>
                                        <option>Tajikistan</option>
                                        <option>Tanzania</option>
                                        <option>Thailand</option>
                                        <option>Togo</option>
                                        <option>Tonga</option>
                                        <option>Trinidad and Tobago</option>
                                        <option>Tunisia</option>
                                        <option>Turkey</option>
                                        <option>Turkmenistan</option>
                                        <option>Tuvalu</option>

                                        <option>Uganda</option>
                                        <option>Ukraine</option>
                                        <option>United Arab Emirates</option>
                                        <option>United Kingdom</option>
                                        <option>United States</option>
                                        <option>Uruguay</option>
                                        <option>Uzbekistan</option>

                                        <option>Vanuatu</option>
                                        <option>Vatican City</option>
                                        <option>Venezuela</option>
                                        <option>Vietnam</option>

                                        <option>Yemen</option>

                                        <option>Zambia</option>
                                        <option>Zimbabwe</option>
                                    </Form.Select>
                                </div>

                                {/* Confirm Button */}
                                <Button
                                    type="submit"
                                    onClick={handleSubmit}
                                    className="w-100 mt-4 py-2 rounded-3 fw-semibold"
                                    style={{ backgroundColor: '#f5b301', border: 'none', color: '#000' }}
                                >
                                    Confirm changes
                                </Button>
                            </Modal.Body>
                        </Modal>
                    </div>
                </Container>
            </Navbar>

            {/* Modal */}
            {/* <Modal
                show={showModal}
                onHide={handleClose}
                centered
                size="xl"
                backdrop="static"
                keyboard={false}
            >
                <Modal.Body>
                    <Container fluid className="py-5">
                        <Row>
                            <Col lg={5} className="">
                                <div>
                                    <h5><img src="images/Ai-ask.PNG" alt="" /> Asked Ai Meta</h5>
                                    <div>
                                        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Expedita minima minus provident molestias, ipsam magnam.</p>
                                    </div>
                                    <div>
                                        <input type="text" className="form-control shadow-none bg-light border-dark" placeholder="+ New Chat" />
                                    </div>
                                    <div className="mt-2">
                                        <span>Discover</span>
                                    </div>
                                </div>
                            </Col>
                            <Col lg={7}>
                                <div className="d-flex">
                                    <h5><img src="images/Ai-ask.PNG" alt="" /></h5>
                                    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Molestias unde at quaerat commodi eos est officia sit nisi odit. Quidem quisquam suscipit molestiae magnam fugit fugiat enim autem placeat nam!</p>
                                </div>
                                <div className="ms-5">
                                    <p>How can i help you? Today we learn about html css javascript React</p>
                                </div>
                                <div className="d-flex gap-3 ms-5">
                                    <div>
                                        <button className="btn btn-sm rounded-2 border border-dark">What are feec and IBKR?</button>
                                    </div>
                                    <div>
                                        <button className="btn btn-sm rounded-2 border border-dark">What are feec and IBKR?</button>
                                    </div>
                                    <div>
                                        <button className="btn btn-sm rounded-2 border border-dark">What are feec and IBKR?</button>
                                    </div>
                                </div>
                                <div className="text-center mt-3">
                                    <span>Discover more topics</span>
                                </div>
                            </Col>
                        </Row>
                        <div style={{ paddingTop: "120px" }} className="text-end">
                            <div className="d-flex gap-3">
                                <input type="text" className="form-control shadow-none py-2 w-50 ms-auto" placeholder="How i can help you? i'm all ears!" />
                                <button className="btn bg-light border"><i className="fa fa-solid fa-arrow-right bg-light btn-light px-3 "></i></button>
                            </div>
                        </div>

                    </Container>
                </Modal.Body>
                <div className="d-flex py-3">
                    <div className="ms-auto me-2">
                        <Button variant="secondary" onClick={handleClose}>
                            Close
                        </Button>
                    </div>
                </div>
            </Modal> */}
        </>
    );
}

export default Header;
