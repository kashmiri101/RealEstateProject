import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, ListGroup } from 'react-bootstrap';
import { FaUserCircle } from 'react-icons/fa';

export default function Profile() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        country: '',
        city: '',
        location: '',
        companyName: '',
        officeAddress: '',
        brokerName: '',
        website: '',
        accountType: 'Trader',
        about: '',
        profilePicture: null,
    });

    const [filteredCities, setFilteredCities] = useState([]);
    const [locationSuggestions, setLocationSuggestions] = useState([]);

    const cityLocationMap = {
        Lahore: [], Karachi: [], Islamabad: [], Rawalpindi: [], Multan: [], Faisalabad: [], Peshawar: [],
        Gujranwala: [], Sialkot: [], Hyderabad: [], Quetta: [], Bahawalpur: [], Sargodha: [], Sahiwal: [],
        Abbottabad: [], Murree: [], WahCantt: [], Mardan: [], Mansehra: [], Jhelum: [], AhmedpurEast: [],
        Arifwala: [], Attock: [], Bannu: [], Batkhela: [], Bhakkar: [], Burewala: [], Chakwal: [],
        Charsadda: [], Chiniot: [], Dadu: [], Daska: [], DeraGhaziKhan: [], DeraIsmailKhan: [], Gawadar: [],
        Gujrat: [], Hafizabad: [], Haripur: [], Jacobabad: [], Jaranwala: [], Jhang: [], Kamoke: [],
        Kasur: [], Khairpur: [], Khanewal: [], Khanpur: [], Khushab: [], Kohat: [], KotAddu: [], Kotli: [],
        Layyah: [], Lodhran: [], MandiBahauddin: [], MianChannu: [], Mianwali: [], MirpurAJK: [],
        MirpurKhas: [], Muzaffargarh: [], MuzaffarabadAJK: [], NankanaSahib: [], Narowal: [], Nawabshah: [],
        Okara: [], Pakpattan: [], RahimYarKhan: [], Sadiqabad: [], Sheikhupura: [], Shikarpur: [],
        Sukkur: [], Swabi: [], Swat: [], TandoAdam: [], TandoAllahyar: [], Taxila: [],
        TobaTekSingh: [], Vehari: []
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // If city input, filter suggestions
        if (name === 'city') {
            const suggestions = Object.keys(cityLocationMap).filter(city =>
                city.toLowerCase().includes(value.toLowerCase())
            );
            setFilteredCities(suggestions);
        }
    };

    const handleCitySelect = (city) => {
        setFormData(prev => ({ ...prev, city }));
        setFilteredCities([]);
    };

    const handleLocationSelect = (location) => {
        setFormData(prev => ({ ...prev, location }));
        setLocationSuggestions([]);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setFormData(prev => ({ ...prev, profilePicture: file }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Profile Data:', formData);
        alert('Profile details submitted successfully!');
    };

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            if (formData.location.length > 2) {
                fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(formData.location)}&limit=5`)
                    .then(res => res.json())
                    .then(data => setLocationSuggestions(data))
                    .catch(err => {
                        console.error('Error fetching location:', err);
                        setLocationSuggestions([]);
                    });
            } else {
                setLocationSuggestions([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounce);
    }, [formData.location]);

    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={10}>
                    <Card className="p-4 shadow border-0 rounded-4 bg-white">
                        <div className="text-center mb-4">
                            <FaUserCircle size={100} className="text-primary" />
                            <h4 className="mt-3 mb-0">Edit Your Profile</h4>
                            <p className="text-muted">Update your personal details</p>
                        </div>

                        <Form onSubmit={handleSubmit}>
                            <Row className="mb-3">
                                <Col sm={6}>
                                    <Form.Label>First Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        placeholder="Enter your first name"
                                        required
                                        className="shadow-none"
                                    />
                                </Col>
                                <Col sm={6}>
                                    <Form.Label>Last Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        placeholder="Enter your last name"
                                        required
                                        className="shadow-none"
                                    />
                                </Col>
                            </Row>

                            <Row className="mb-3">
                                <Col sm={6}>
                                    <Form.Label>Contact Number</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+92 300 1234567"
                                        required
                                        className="shadow-none"
                                    />
                                </Col>
                                <Col sm={6}>
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="your@email.com"
                                        required
                                        className="shadow-none"
                                    />
                                </Col>
                            </Row>

                            <Row className="mb-3">
                                <Col sm={12}>
                                    <Form.Label>Country</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="country"
                                        value={formData.country}
                                        onChange={handleChange}
                                        placeholder="Enter your country"
                                        className="shadow-none"
                                    />
                                </Col>
                            </Row>

                            <Row className="mb-3 position-relative">
                                <Col sm={6}>
                                    <Form.Label>City</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        placeholder="Enter your city"
                                        className="shadow-none"
                                        autoComplete="off"
                                    />
                                    {filteredCities.length > 0 && (
                                        <ListGroup className="position-absolute w-100 shadow z-3" style={{ maxHeight: 150, overflowY: 'auto' }}>
                                            {filteredCities.map((city, index) => (
                                                <ListGroup.Item key={index} action onClick={() => handleCitySelect(city)}>
                                                    {city}
                                                </ListGroup.Item>
                                            ))}
                                        </ListGroup>
                                    )}
                                </Col>

                                <Col sm={6}>
                                    <Form.Label>Location</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="Enter specific location"
                                        className="shadow-none"
                                        autoComplete="off"
                                    />
                                    {locationSuggestions.length > 0 && (
                                        <ListGroup className="position-absolute w-100 shadow z-3" style={{ maxHeight: 150, overflowY: 'auto', top: '100%', zIndex: 10 }}>
                                            {locationSuggestions.map((loc, index) => (
                                                <ListGroup.Item key={index} action onClick={() => handleLocationSelect(loc.display_name)}>
                                                    {loc.display_name}
                                                </ListGroup.Item>
                                            ))}
                                        </ListGroup>
                                    )}
                                </Col>
                            </Row>

                            <Row className="mb-3">
                                <Col sm={6}>
                                    <Form.Label>Company Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="companyName"
                                        value={formData.companyName}
                                        onChange={handleChange}
                                        placeholder="Company name"
                                        className="shadow-none"
                                    />
                                </Col>
                                <Col sm={6}>
                                    <Form.Label>Office Address</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="officeAddress"
                                        value={formData.officeAddress}
                                        onChange={handleChange}
                                        placeholder="Office address"
                                        className="shadow-none"
                                    />
                                </Col>
                            </Row>

                            <Row className="mb-3">
                                <Col sm={6}>
                                    <Form.Label>Broker Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="brokerName"
                                        value={formData.brokerName}
                                        onChange={handleChange}
                                        placeholder="Enter broker name"
                                        className="shadow-none"
                                    />
                                </Col>
                                <Col sm={6}>
                                    <Form.Label>Website</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="website"
                                        value={formData.website}
                                        onChange={handleChange}
                                        placeholder="https://example.com"
                                        className="shadow-none"
                                    />
                                </Col>
                            </Row>

                            <Row className="mb-3">
                                <Col sm={6}>
                                    <Form.Label>Account Type</Form.Label>
                                    <Form.Select
                                        name="accountType"
                                        value={formData.accountType}
                                        onChange={handleChange}
                                        className="shadow-none"
                                    >
                                        <option value="Trader">Trader</option>
                                        <option value="Investor">Investor</option>
                                        <option value="Broker">Broker</option>
                                    </Form.Select>
                                </Col>
                                <Col sm={6}>
                                    <Form.Label>Profile Picture</Form.Label>
                                    <Form.Control
                                        type="file"
                                        name="profilePicture"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="shadow-none"
                                    />
                                </Col>
                            </Row>

                            <Form.Group className="mb-3">
                                <Form.Label>About Me</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    name="about"
                                    rows={4}
                                    value={formData.about}
                                    onChange={handleChange}
                                    placeholder="Write something about yourself..."
                                    className="shadow-none"
                                />
                            </Form.Group>

                            <div className="text-end">
                                <Button type="submit" variant="primary">
                                    Save Profile
                                </Button>
                            </div>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
