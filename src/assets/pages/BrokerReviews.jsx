import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Badge } from "react-bootstrap";

export default function BrokerReviews() {
const [selectedFilters, setSelectedFilters] = useState([]);

const filterOptions = [
  "Stock, ETF",
  "Forex",
  "Fund",
  "Bond",
  "Options",
  "Futures",
  "Crypto",
  "CFD",
];

const filterContentMap = {
  // (Unchanged)
};

const handleCheckboxChange = (e) => {
  const { value, checked } = e.target;
  setSelectedFilters((prev) =>
    checked ? [...prev, value] : prev.filter((f) => f !== value)
  );
};

const brokers = [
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

const brokersToShow =
  selectedFilters.length === 0
    ? brokers
    : brokers.filter((broker) =>
        broker.categories?.some((cat) => selectedFilters.includes(cat))
      );

  return (
    <>
      <section className="py-5 bg-light">
        <Container>
          {/* Heading Section */}
          <div className="text-center mb-4 px-3">
            <h1>Broker Excellence Reviews</h1>
            <p className="fs-5 mt-3">
              Discover top-rated brokers through expert insights and real user experiences.
              Make smarter investment decisions with{" "}
              <a
                href="https://breefa.com"
                className="text-dark fw-bold text-decoration-underline"
              >
                Breefa.com’s
              </a>{" "}
              trusted evaluations.
            </p>

            {/* Search Input */}
            <Form.Control
              type="text"
              placeholder="Type broker name"
              className="mx-auto mt-3"
              style={{ maxWidth: "420px" }}
            />

            {/* Custom Checkboxes */}
            <div className="d-flex flex-wrap justify-content-center gap-2 gap-sm-3 mt-4">
              {filterOptions.map((option, i) => (
                <label
                  key={i}
                  className="d-flex align-items-center gap-2  px-3 py-2 rounded"
                  style={{
                    border: "2px solid#3B7F84",
                    cursor: "pointer",
                    fontSize: "14px",
                    backgroundColor: "#fff",
                    whiteSpace: "nowrap",
                  }}
                >
                  <input
                    type="checkbox"
                    value={option}
                    checked={selectedFilters.includes(option)}
                    onChange={handleCheckboxChange}
                    className="form-check-input m-0"
                    style={{
                      width: "16px",
                      height: "16px",
                      accentColor: "#0d6efd",
                    }}
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>

          {/* Brokers Available Notice */}
          {selectedFilters.length > 0 && (
            <div className="text-center text-muted mb-4">
              <strong>Brokers available</strong> in{" "}
              <span className="text-dark">Pakistan in 2025</span>
            </div>
          )}

          {/* Broker Cards */}
          <Row className="gy-4 mt-5">
            {brokersToShow.map((broker, i) => (
              <Col xs={12} md={6} lg={4} key={i}>
                <div
                  className="bg-white rounded-4 shadow-sm p-4 position-relative d-flex flex-column h-100"
                  style={{ border: "2px solid #3B7F84", boxShadow: "0 0 0 1px rgba(0,0,0,0.05)" }}
                >
                  {/* Badge */}
                  <div className="position-absolute top-0 start-50 translate-middle-x" style={{ marginTop: "-14px" }}>
                    <Badge bg="" className="px-3 py-1 rounded-pill" style={{ fontSize: "13px", fontWeight: "500", background:"#3B7F84" }}>
                      ✅ Recommended for you
                    </Badge>
                  </div>

                  <div className="mt-4">
                    {/* Logo + Title */}
                    <div className="d-flex align-items-center mb-2">
                      <img
                        src={broker.logo}
                        alt={broker.name}
                        width="40"
                        height="40"
                        className="me-3"
                        style={{ borderRadius: "4px" }}
                      />
                      <div>
                        <h5 className="fw-bold mb-0" style={{ fontSize: "17px" }}>
                          {broker.name}
                        </h5>
                        <div className="text-dark fw-semibold" style={{ fontSize: "14px" }}>
                          {broker.rating}
                        </div>
                      </div>
                    </div>

                    {/* Users */}
                    <div className="text-muted small mb-2">
                      <i className="bi bi-people me-1" />
                      {broker.users} people chose this broker
                    </div>

                    <hr className="my-2" />

                    {/* Info Grid */}
                    <div className="small lh-sm">
                      <div className="d-flex justify-content-between py-1">
                        <span>Fee level:</span>
                        <span className="fw-medium text-dark ">{broker.fee}</span>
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
                      variant="primary"
                      className="w-100 mt-3 d-flex justify-content-center align-items-center gap-2"
                      style={{ backgroundColor: "#3B7F84", fontWeight: "500", fontSize: "15px", border: "none" }}
                    >
                      VISIT BROKER →
                    </Button>

                    {/* Risk Note */}
                    <p className="text-center text-muted small mt-2 mb-2">{broker.riskNote}</p>

                    {/* Links */}
                    <div className="text-center">
                      <a href="#" className="d-block text-decoration-none text-muted small mb-1" style={{ fontSize: "13px" }}>
                        <i className="bi bi-bookmark me-1" /> SAVE TO SHORTLIST
                      </a>
                      <a href="#" className="d-block text-decoration-underline text-dark small" style={{ fontSize: "13px" }}>
                        Read review
                      </a>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

    </>
  )
}
