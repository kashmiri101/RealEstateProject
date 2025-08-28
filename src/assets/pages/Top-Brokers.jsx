import React, { useState, useEffect } from 'react';
import { Container, Button, Row, Col, Form, Card } from 'react-bootstrap'
import { FaMapMarkerAlt } from "react-icons/fa";
import SwiperCore from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCheck, faChevronRight } from '@fortawesome/free-solid-svg-icons';

export default function TopBrokers() {
  // Reusable card for brokers and agencies
  const BrokerCard = ({ title = "COMPANY NAME" }) => (
    <Card className="border shadow-sm h-100">
      <Card.Body className="d-flex align-items-start gap-3">
        <div
          style={{ width: '80px', height: '50px', background: '#B6EAC8' }}
        ><span className='ms-2'>ICON</span></div>
        <div>
          <h6 className="fw-bold">{title}</h6>
          <p className="mb-0 small text-muted">
            Lorem ipsum dolor sit amet, consectetur<br />
            Duis convallis ligula non.
          </p>
        </div>
      </Card.Body>
    </Card>
  );

  const FeaturedCard = ({ city }) => (
    <Card className="border shadow-sm h-100">
      <Card.Body>
        <h6 className="fw-bold">{city}</h6>
        <p className="mb-0 small text-muted">
          Lorem ipsum dolor sit amet,<br />
          Consectetur adipiscing elit. Duis<br />
          Convallis ligula non.
        </p>
      </Card.Body>
    </Card>
  );

  const [selectedCity, setSelectedCity] = useState('');
  const [locationOptions, setLocationOptions] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState('');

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

  useEffect(() => {
    if (selectedCity) {
      fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(selectedCity)}&limit=10`)
        .then(res => res.json())
        .then(data => {
          const locations = data.map(loc => loc.display_name);
          setLocationOptions(locations);
        })
        .catch(err => {
          console.error('Error fetching locations:', err);
          setLocationOptions([]);
        });
    } else {
      setLocationOptions([]);
    }
  }, [selectedCity]);

  // You can keep your brokersToShow, sliders, sections, etc. here...


  const brokersToShow = [
    {
      name: "Interactive Brokers",
      logo: "/images/interactive-brokers-review.webp",
      rating: "4.9/5",
      users: "265,096",
      fee: "Low 4.3/5",
      inactivityFee: "No",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "2025 AWARD WINNER",
      categories: ["Stock, ETF"]
    },
    {
      name: "IC Markets",
      logo: "/images/ic1.jpeg",
      rating: "4.4/5",
      users: "31,629",
      fee: "Low 4.5/5",
      inactivityFee: "No",
      protection: "Yes",
      mobile: "Yes 3.8/5",
      riskNote: "70.64% of retail CFD accounts lose money",
      categories: ["Forex"]
    },
    {
      name: "Admirals (Admiral Markets)",
      logo: "/images/admirals-admiral-markets-review.webp",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["Stock, ETF", "Fund"]
    },
    {
      name: "IG",
      logo: "/images/ig-review.webp",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["Stock, ETF", "Options"]
    },
    {
      name: "Spreadex",
      logo: "/images/spreadex-review.webp",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["Stock, ETF"]
    },
    {
      name: "Fusion Markets",
      logo: "/images/fusion-markets-review.webp",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["Forex"]
    },
    {
      name: "Pepperstone",
      logo: "/images/pepperstone-review.png",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["Forex", "CFD"]
    },
    {
      name: "FXCM",
      logo: "/images/fxcm-review.webp",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["Futures"]
    },
    {
      name: "Axi",
      logo: "/images/axitrader-review.webp",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["Bond"]
    },
    {
      name: "Alpaca Trading",
      logo: "/images/alpaca-trading-review.webp",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["Crypto"]
    },
    {
      name: "FP Markets",
      logo: "/images/fp-markets-review.webp",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["Forex", "Futures"]
    },
    {
      name: "XM",
      logo: "/images/xm-review.webp",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["Crypto"]
    },
    {
      name: "ActivTrades",
      logo: "/images/activtrades-review.webp",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["CFD"]
    },
    {
      name: "Hantec Markets",
      logo: "/images/hantec-markets-review.png",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["Bond"]
    },
    {
      name: "Zacks Trade",
      logo: "/images/zacks-trade-review.webp",
      rating: "4.4/5",
      users: "9,335",
      fee: "Low 3.6/5",
      inactivityFee: "Yes",
      protection: "Yes",
      mobile: "Yes 4.3/5",
      riskNote: "75% of retail CFD accounts lose money",
      categories: ["Stock, ETF"]
    },
  ];

  return (
    <>
      {/* section 1  */}
      <section className="py-5">
        <Container>
          {/* Heading */}
          <div className="text-center mb-4">
            <h2 className="">Find Top Brokers Companies In Pakistan</h2>
            <p className="text-muted mb-0">
              Search the asset trading agents in Pakistan dealing in trading for sale and purchase.
            </p>
          </div>

          {/* Search Bar Section */}
          <div
            className="rounded-4  px-4 py-3 mb-5 mx-auto"
            style={{
              backgroundColor: "#ffffff",
              maxWidth: "100%",
              overflow: "hidden",
            }}
          >
            <Row className="align-items-center gy-2 py-3">
              <Col xs={12} md={3}>
                <Form.Select
                  className="border-0 rounded-3 py-2 shadow-none"
                  style={{ backgroundColor: "#f8f9fa", height: "48px" }}
                >
                  <option>Assest Type</option>
                  <option>All</option>
                  <option>Home</option>
                  <option>Commercial</option>
                </Form.Select>
              </Col>
              <Col xs={12} md={2}>
                <Form.Select
                  className="border-0 rounded-3 py-2 shadow-none"
                  style={{ backgroundColor: "#f8f9fa", height: "48px" }}
                  value={selectedCity}
                  onChange={(e) => {
                    setSelectedCity(e.target.value);
                    setSelectedLocation('');
                  }}
                >
                  <option value="">Select City</option>
                  {Object.keys(cityLocationMap).map((city, index) => (
                    <option key={index} value={city}>
                      {city}
                    </option>
                  ))}
                </Form.Select>
              </Col>

              <Col xs={12} md={3} className="position-relative">
                <Form.Control
                  type="text"
                  placeholder="Search Location"
                  className="border-0 rounded-3 py-2 shadow-none"
                  style={{ backgroundColor: "#f8f9fa",}}
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  disabled={!selectedCity}
                />

                {/* Suggestion Dropdown */}
                {selectedLocation && locationOptions.length > 0 && (
                  <div
                    className="position-absolute w-100 bg-white border rounded-3 shadow-sm z-3"
                    style={{ maxHeight: "200px", overflowY: "auto", top: "100%" }}
                  >
                    {locationOptions
                      .filter((loc) =>
                        loc.toLowerCase().includes(selectedLocation.toLowerCase())
                      )
                      .map((loc, index) => (
                        <div
                          key={index}
                          className="px-3 py-2 border-bottom small text-muted location-option"
                          style={{ cursor: "pointer" }}
                          onClick={() => setSelectedLocation(loc)}
                        >
                          {loc}
                        </div>
                      ))}
                  </div>
                )}
              </Col>

              <Col xs={12} md={3}>
                <Form.Select
                  className="border-0 rounded-3 py-2 shadow-none"
                  style={{ backgroundColor: "#f8f9fa", height: "48px" }}
                >
                  <option>Company</option>
                </Form.Select>
              </Col>
              <Col xs={12} md={1}>
                <Button
                  className="w-100 h-100 px-2 fw-semibold"
                  style={{
                    backgroundColor: "#3B7F84",
                    borderColor: "#00b386",
                    height: "48px",
                  }}
                >
                  Search
                </Button>
              </Col>
            </Row>
          </div>

          {/* Titanium Agencies Heading */}
          {/* <h5 className="fw-bold mb-4">Titanium Agencies</h5> */}

          {/* Agencies Cards */}
          {/* <Row className="g-3">
            {[
              {
                name: "Property Manager",
                stats: "22 for Sale | 1 for Rent",
                city: "Lahore",
                logo: "images/pm.jpg"
              },
              {
                name: "New City Estate",
                stats: "123 for Sale",
                city: "Lahore",
                logo: "images/Nc.png"
              },
              {
                name: "Bravo Estate",
                stats: "75 for Sale | 2 for Rent",
                city: "Lahore",
                logo: "images/bravo.jpg"
              },
              {
                name: "Taha Associates",
                stats: "140 for Sale",
                city: "Lahore",
                logo: "images/taha.png"
              }
            ].map((agency, index) => (
              <Col xs={12} sm={6} md={4} lg={3} key={index}>
                <Card className="border-0 shadow-sm rounded-4 h-100">
                  <Card.Body className="text-center">
                    <img
                      src={agency.logo}
                      alt={agency.name}
                      className="mb-3"
                      style={{ height: 40, objectFit: "contain" }}
                    />
                    <Card.Title as="h6" className="mb-1 fw-semibold">
                      {agency.name}
                    </Card.Title>
                    <Card.Text className="text-muted small mb-1">
                      {agency.stats}
                    </Card.Text>
                    <div className="text-success small d-flex justify-content-center align-items-center gap-1">
                      <FaMapMarkerAlt /> <span>{agency.city}</span>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row> */}
        </Container>
      </section>

      {/* section 2  */}
      {/* titinium agencies  */}
      <section className="career">
        <Container>
          <div className='text-center'>
            <h5 className="fw-bold mb-3 text-center">Titinium Agencies</h5>
          </div>
          <div className="position-relative">
            {/* Navigation Buttons */}
            <div className="d-flex justify-content-between mt-4">
              <Button
                className="swiper-button-prev-custom text-light"
                variant="outline-success"
                style={{ background: "#3B7F84" }}
              >
                ← Prev
              </Button>
              <Button
                className="swiper-button-next-custom text-light"
                variant="outline-success"
                style={{ background: "#3B7F84" }}
              >
                Next →
              </Button>
            </div>
            {/* Swiper Slider */}
            <Swiper
              modules={[Navigation]}
              navigation={{
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
              }}
              slidesPerView={3}
              spaceBetween={20}
              loop={true}
              autoplay={{ delay: 4000 }}
              className="mt-4"
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                992: { slidesPerView: 3 },
              }}

            >
              {brokersToShow.map((broker, i) => (
                <SwiperSlide key={i}>
                  <div
                    className="bg-white rounded-4 p-4 h-100 text-center border"
                    style={{
                      border: '2px solid #d1e7dd',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                      position: 'relative',
                    }}

                  >

                    {/* Badge */}
                    <div
                      className="position-absolute top-0 start-50"
                      style={{
                        transform: 'translateX(-50%)',
                        marginTop: '6px',
                        zIndex: 1,
                      }}
                    >
                      <span
                        className="text-white px-3 py-1 rounded-pill"
                        style={{ fontSize: '12px', fontWeight: '500', background:"#3B7F84" }}
                      >
                        ✅ Recommended for you
                      </span>
                    </div>

                    {/* Broker Logo and Name */}
                    <div className="d-flex justify-content-center align-items-center gap-2 mt-5">
                      <img
                        src={broker.logo}
                        alt={broker.name}
                        width="30"
                        height="30"
                        style={{ objectFit: 'contain', borderRadius: '4px' }}
                      />
                      <div>
                        <h6 className="mb-0 fw-bold">{broker.name}</h6>
                        <small className="text-success">{broker.rating}</small>
                      </div>
                    </div>

                    {/* People Chose */}
                    <p className="small text-muted mt-2 mb-0">
                      {broker.users} people chose this broker
                    </p>

                    <hr className="my-2" />

                    {/* Features */}
                    <div className="text-start small lh-sm px-2">
                      <div className="d-flex justify-content-between py-1">
                        <span>Fee level:</span>
                        <span className="text-success">{broker.fee}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1">
                        <span>Inactivity fee:</span>
                        <span>{broker.inactivityFee}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1">
                        <span>Investor protection:</span>
                        <span>{broker.protection}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1">
                        <span>Mobile platform:</span>
                        <span>{broker.mobile}</span>
                      </div>
                    </div>

                    {/* Visit Button */}
                    <Button
                      className="mt-3 w-100"
                      style={{
                        backgroundColor: '#2f7478',
                        border: 'none',
                        fontWeight: '500',
                        fontSize: '15px',
                      }}
                    >
                      VISIT BROKER →
                    </Button>

                    {/* Bottom Info */}
                    {broker.extra && (
                      <p className="text-muted small mt-2 mb-1">
                        {broker.extra}
                      </p>
                    )}

                    {/* Links */}
                    <div className="text-center">
                      <a
                        href="#"
                        className="d-block text-muted small"
                        style={{ fontSize: '13px' }}
                      >
                        SAVE TO SHORTLIST
                      </a>
                      <a
                        href="#"
                        className="d-block text-primary small text-decoration-underline"
                        style={{ fontSize: '13px' }}
                      >
                        Read review
                      </a>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Container>
      </section>

      {/* SECTION 3 - FEATURED AGENCIES */}
      <section className="career py-5">
        <Container>
          <div className='text-center'>
            <h4 className="fw-bold mb-3 text-center">Featured Agencies</h4>
          </div>
          <div className="position-relative">
            {/* Navigation Buttons */}
            <div className="d-flex justify-content-between mt-4">
              <Button
                className="swiper-button-prev-custom text-light"
                variant="outline-success"
                style={{ background: "#3B7F84" }}
              >
                ← Prev
              </Button>
              <Button
                className="swiper-button-next-custom text-light"
                variant="outline-success"
                style={{ background: "#3B7F84" }}
              >
                Next →
              </Button>
            </div>
            {/* Swiper Slider */}
            <Swiper
              modules={[Navigation]}
              navigation={{
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
              }}
              slidesPerView={3}
              spaceBetween={20}
              loop={true}
              autoplay={{ delay: 4000 }}
              className="mt-4"
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                992: { slidesPerView: 3 },
              }}

            >
              {brokersToShow.map((broker, i) => (
                <SwiperSlide key={i}>
                  <div
                    className="bg-white rounded-4 p-4 h-100 text-center border"
                    style={{
                      border: '2px solid #d1e7dd',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                      position: 'relative',
                    }}

                  >

                    {/* Badge */}
                    <div
                      className="position-absolute top-0 start-50"
                      style={{
                        transform: 'translateX(-50%)',
                        marginTop: '6px',
                        zIndex: 1,
                      }}
                    >
                      <span
                        className="text-white px-3 py-1 rounded-pill"
                        style={{ fontSize: '12px', fontWeight: '500',  background:"#3B7F84" }}
                      >
                        ✅ Recommended for you
                      </span>
                    </div>

                    {/* Broker Logo and Name */}
                    <div className="d-flex justify-content-center align-items-center gap-2 mt-5">
                      <img
                        src={broker.logo}
                        alt={broker.name}
                        width="30"
                        height="30"
                        style={{ objectFit: 'contain', borderRadius: '4px' }}
                      />
                      <div>
                        <h6 className="mb-0 fw-bold">{broker.name}</h6>
                        <small className="text-success">{broker.rating}</small>
                      </div>
                    </div>

                    {/* People Chose */}
                    <p className="small text-muted mt-2 mb-0">
                      {broker.users} people chose this broker
                    </p>

                    <hr className="my-2" />

                    {/* Features */}
                    <div className="text-start small lh-sm px-2">
                      <div className="d-flex justify-content-between py-1">
                        <span>Fee level:</span>
                        <span className="text-success">{broker.fee}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1">
                        <span>Inactivity fee:</span>
                        <span>{broker.inactivityFee}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1">
                        <span>Investor protection:</span>
                        <span>{broker.protection}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1">
                        <span>Mobile platform:</span>
                        <span>{broker.mobile}</span>
                      </div>
                    </div>

                    {/* Visit Button */}
                    <Button
                      className="mt-3 w-100"
                      style={{
                        backgroundColor: '#2f7478',
                        border: 'none',
                        fontWeight: '500',
                        fontSize: '15px',
                      }}
                    >
                      VISIT BROKER →
                    </Button>

                    {/* Bottom Info */}
                    {broker.extra && (
                      <p className="text-muted small mt-2 mb-1">
                        {broker.extra}
                      </p>
                    )}

                    {/* Links */}
                    <div className="text-center">
                      <a
                        href="#"
                        className="d-block text-muted small"
                        style={{ fontSize: '13px' }}
                      >
                        SAVE TO SHORTLIST
                      </a>
                      <a
                        href="#"
                        className="d-block text-primary small text-decoration-underline"
                        style={{ fontSize: '13px' }}
                      >
                        Read review
                      </a>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Container>
      </section>

      {/* SECTION 3 - BROWSE AGENCIES BY COUNTRY */}
      <section className="career py-5">
        <Container>
          <div className='text-center'>
            <h4 className="fw-bold mb-3 text-center">Browse Agencies by City</h4>
          </div>
          <div className="position-relative">
            {/* Navigation Buttons */}
            <div className="d-flex justify-content-between mt-4">
              <Button
                className="swiper-button-prev-custom text-light"
                variant="outline-success"
                style={{ background: "#3B7F84" }}
              >
                ← Prev
              </Button>
              <Button
                className="swiper-button-next-custom text-light"
                variant="outline-success"
                style={{ background: "#3B7F84" }}
              >
                Next →
              </Button>
            </div>
            {/* Swiper Slider */}
            <Swiper
              modules={[Navigation]}
              navigation={{
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
              }}
              slidesPerView={3}
              spaceBetween={20}
              loop={true}
              autoplay={{ delay: 4000 }}
              className="mt-4"
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                992: { slidesPerView: 3 },
              }}

            >
              {brokersToShow.map((broker, i) => (
                <SwiperSlide key={i}>
                  <div
                    className="bg-white rounded-4 p-4 h-100 text-center border"
                    style={{
                      border: '2px solid #d1e7dd',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                      position: 'relative',
                    }}

                  >

                    {/* Badge */}
                    <div
                      className="position-absolute top-0 start-50"
                      style={{
                        transform: 'translateX(-50%)',
                        marginTop: '6px',
                        zIndex: 1,
                      }}
                    >
                      <span
                        className="text-white px-3 py-1 rounded-pill"
                        style={{ fontSize: '12px', fontWeight: '500', background:"#3B7F84" }}
                      >
                        ✅ Recommended for you
                      </span>
                    </div>

                    {/* Broker Logo and Name */}
                    <div className="d-flex justify-content-center align-items-center gap-2 mt-5">
                      <img
                        src={broker.logo}
                        alt={broker.name}
                        width="30"
                        height="30"
                        style={{ objectFit: 'contain', borderRadius: '4px' }}
                      />
                      <div>
                        <h6 className="mb-0 fw-bold">{broker.name}</h6>
                        <small className="text-success">{broker.rating}</small>
                      </div>
                    </div>

                    {/* People Chose */}
                    <p className="small text-muted mt-2 mb-0">
                      {broker.users} people chose this broker
                    </p>

                    <hr className="my-2" />

                    {/* Features */}
                    <div className="text-start small lh-sm px-2">
                      <div className="d-flex justify-content-between py-1">
                        <span>Fee level:</span>
                        <span className="text-success">{broker.fee}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1">
                        <span>Inactivity fee:</span>
                        <span>{broker.inactivityFee}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1">
                        <span>Investor protection:</span>
                        <span>{broker.protection}</span>
                      </div>
                      <div className="d-flex justify-content-between py-1">
                        <span>Mobile platform:</span>
                        <span>{broker.mobile}</span>
                      </div>
                    </div>

                    {/* Visit Button */}
                    <Button
                      className="mt-3 w-100"
                      style={{
                        backgroundColor: '#2f7478',
                        border: 'none',
                        fontWeight: '500',
                        fontSize: '15px',
                      }}
                    >
                      VISIT BROKER →
                    </Button>

                    {/* Bottom Info */}
                    {broker.extra && (
                      <p className="text-muted small mt-2 mb-1">
                        {broker.extra}
                      </p>
                    )}

                    {/* Links */}
                    <div className="text-center">
                      <a
                        href="#"
                        className="d-block text-muted small"
                        style={{ fontSize: '13px' }}
                      >
                        SAVE TO SHORTLIST
                      </a>
                      <a
                        href="#"
                        className="d-block text-primary small text-decoration-underline"
                        style={{ fontSize: '13px' }}
                      >
                        Read review
                      </a>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Container>
      </section>


    </>
  )
}
