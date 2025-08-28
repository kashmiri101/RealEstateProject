import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaYoutube } from "react-icons/fa";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldAlt, faCheck } from '@fortawesome/free-solid-svg-icons';
import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

// Register chart components
ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function PortfolioTracker() {
  const [range, setRange] = useState("30D");

  const chartData = {
    labels: ["23 Apr", "24 Apr", "25 Apr", "26 Apr", "27 Apr", "28 Apr", "29 Apr"],
    datasets: [
      {
        label: "Portfolio Value",
        data: [820, 830, 840, 1000, 970, 980, 1005],
        fill: true,
        backgroundColor: "rgba(0, 200, 140, 0.2)",
        borderColor: "#00b894",
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        position: "right", // ✅ shows Y-axis labels on the right
        beginAtZero: false,
        ticks: {
          callback: function (value) {
            return `$${value}`;
          },
        },
      },
    },
  };


  return (
    <>
      {/* section 1  */}
      <section className="investment py-5 text-light" style={{ background: "#00666D" }}>
        <Container>
          <div className="text-center">
            {/* Use responsive heading classes */}
            <h1 className="display-4 display-md-3 display-sm-2">
              All Your Investments In One Place.
              <br />
              Automatically And Securely.
            </h1>
            {/* Use responsive font size classes for paragraph */}
            <p className="fs-5 fs-md-6 fs-sm-7">
              No more spreadsheets, manual updates or missing transactions.
              <br />
              Get a complete overview of your portfolio on a single platform.
            </p>
          </div>

          <div className="text-center mt-5">
            {/* Make button padding responsive with spacing utilities */}
            <button className="btn text-dark px-4 px-md-5 py-2" style={{ background: "#C2EDCE" }}>
              Start Tracking For Free
            </button>
          </div>
        </Container>
      </section>

      {/* section 2  */}
      <section className="py-5" style={{ backgroundColor: "#E6FAED" }}>
        <Container className="d-flex justify-content-center">
          <div
            className="position-relative"
            style={{
              width: "100%",       // Full width container for small screens
              maxWidth: "800px",   // max width for larger screens
              height: "auto",      // auto height to maintain responsiveness
              aspectRatio: "16 / 9" // maintain aspect ratio for the chart container
            }}
          >
            {/* Chart fills this container */}
            <div className="w-100 h-100" style={{ minHeight: "300px" }}>
              <Line data={chartData} options={chartOptions} />
            </div>

            {/* Centered YouTube Play Icon */}
            <div
              className="position-absolute top-50 start-50 translate-middle"
              style={{ cursor: "pointer", zIndex: 2 }}
              onClick={() => window.open("https://www.youtube.com/", "_blank")}
            >
              <FaYoutube size={60} color="red" />
            </div>
          </div>
        </Container>
      </section>

      {/* section 3  */}
      <section className="integration py-5">
        <Container>
          <Row className="gy-4 justify-content-center align-items-center">
            {/* LEFT COLUMN */}
            <Col lg={6} md={6} sm={12}>
              <div className="mb-4">
                <h1 className="fw-bold fs-3 fs-md-2 mb-3">
                  SEAMLESS INTEGRATION WITH<br />100+ BROKERS
                </h1>
                <p className="text-muted fs-6">
                  With Support For 100+ Brokers, You Can View And Track All Your Investments In Real Time.
                </p>
              </div>
              <div>
                <button
                  className="btn text-dark px-4 py-2 rounded-2 fw-medium"
                  style={{ background: "#C2EDCE" }}
                >
                  Start tracking for free
                </button>
              </div>
            </Col>

            {/* RIGHT COLUMN */}
            <Col lg={6} md={6} sm={12}>
              <div className="border rounded-4 p-4">
                <Row className="gy-4 justify-content-center text-center">
                  <Col xs={6} sm={6} md={6} lg={6} className="d-flex justify-content-center align-items-center">
                    <img src="images/int-1.png" alt="" className="img-fluid w-75 w-sm-100" />
                  </Col>
                  <Col xs={6} sm={6} md={6} lg={6} className="d-flex justify-content-center align-items-center">
                    <img src="images/int-2.png" alt="" className="img-fluid w-75 w-sm-100" />
                  </Col>
                  <Col xs={12} className="d-flex justify-content-center mt-3">
                    <img src="images/int-3.png" alt="" className="img-fluid w-50 w-sm-75" />
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* section 4   */}
      <section className="analytics py-5" style={{ background: "#F1F5F9" }}>
        <Container>
          <Row className="gy-4 justify-content-center align-items-center">
            {/* Left COLUMN */}
            <Col lg={6} md={6} sm={12} className="d-flex justify-content-center">
              <img src="images/analytics.png" alt="" className="img-fluid" />
            </Col>

            {/* Right COLUMN */}
            <Col lg={6} md={6} sm={12} className="text-center text-md-start">
              <div className="mb-4">
                <h1 className="fw-bold fs-3 fs-md-2 mb-3">
                  DEEP INSIGHTS WITH<br /> ADVANCED PORTFOLIO ANALYTICS
                </h1>
                <p className="text-muted fs-6">
                  Understand your investments like never before with detailed breakdowns. Track all key metrics in a single dashboard and visualize your holdings using our intuitive charts.
                </p>
              </div>
              <div>
                <button
                  className="btn text-dark px-4 py-2 rounded-2 fw-medium"
                  style={{ background: "#C2EDCE" }}
                >
                  Start tracking for free
                </button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* section 5  */}
      <section className="tracking py-5">
        <Container>
          <Row className="gy-4 justify-content-center align-items-center">
            {/* LEFT COLUMN */}
            <Col lg={6} md={6} sm={12}>
              <div className="mb-4">
                <h1 className="fw-bold fs-3 fs-md-2 mb-3">
                  REAL TIME NET WORTH<br />TRACKING
                </h1>
                <p className="text-muted fs-6">
                  With Real-Time Updates And In-Depth Analysis, You Stay In Control And Can Monitor Your Financial Strategy With Confidence.
                </p>
              </div>
              <div>
                <button
                  className="btn text-dark px-4 py-2 rounded-2 fw-medium"
                  style={{ background: "#C2EDCE" }}
                >
                  Start tracking for free
                </button>
              </div>
            </Col>

            {/* RIGHT COLUMN */}
            <Col lg={6} md={6} sm={12} className="position-relative d-flex justify-content-center">
              <img src="images/tracking.jpg" alt="" className="img-fluid" />

              {/* Button group overlay */}
              <div
                className="position-absolute d-flex flex-wrap gap-2 p-2 bg-white rounded shadow"
                style={{ top: '35%', left: '15%', maxWidth: '70%' }}
              >
                <button
                  className="btn btn-primary text-white px-3 py-1 rounded"
                  style={{ fontSize: '0.85rem', flex: '1 1 auto', minWidth: '50px' }}
                >
                  24H
                </button>
                <button
                  className="btn btn-outline-secondary px-3 py-1 rounded"
                  style={{ fontSize: '0.85rem', flex: '1 1 auto', minWidth: '50px' }}
                >
                  7D
                </button>
                <button
                  className="btn btn-outline-secondary px-3 py-1 rounded"
                  style={{ fontSize: '0.85rem', flex: '1 1 auto', minWidth: '50px' }}
                >
                  30D
                </button>
                <button
                  className="btn btn-outline-secondary px-3 py-1 rounded"
                  style={{ fontSize: '0.85rem', flex: '1 1 auto', minWidth: '50px' }}
                >
                  ALL
                </button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* section 6  */}
      <section className="data py-5">
        <Container>
          <Row className="gy-4 justify-content-center align-items-center">
            {/* LEFT COLUMN */}
            <Col lg={6} md={6} sm={12}>
              <div className="mb-4">
                <h1 className="fw-bold fs-3 fs-md-2 mb-3">
                  REAL TIME NET WORTH<br />TRACKING
                </h1>
                <p className="text-muted fs-6">
                  With Real-Time Updates And In-Depth Analysis, You Stay In Control And Can Monitor Your Financial Strategy With Confidence.
                </p>
              </div>
              <div>
                <button
                  className="btn text-dark px-4 py-2 rounded-2 fw-medium"
                  style={{ background: "#C2EDCE" }}
                >
                  Start tracking for free
                </button>
              </div>
            </Col>

            {/* RIGHT COLUMN */}
            <Col lg={6} md={6} sm={12} className="d-flex justify-content-center">
              <div className="position-relative d-flex flex-column align-items-center">

                {/* Font Awesome Shield Icon */}
                <div
                  className="position-absolute bg-dark text-white rounded-circle d-flex justify-content-center align-items-center shadow"
                  style={{
                    top: '-30px',
                    right: '0',
                    width: '60px',
                    height: '60px',
                    zIndex: '2',
                  }}
                >
                  <FontAwesomeIcon icon={faShieldAlt} size="lg" />
                  <FontAwesomeIcon
                    icon={faCheck}
                    size="xs"
                    className="text-success position-absolute"
                    style={{ top: '10px', right: '10px' }}
                  />
                </div>

                {/* Form Card */}
                <div
                  className="bg-white p-4 rounded shadow"
                  style={{ width: '100%', maxWidth: '350px' }}
                >
                  <h6 className="fw-semibold mb-3">Add Transaction</h6>

                  <div className="mb-3">
                    <label className="form-label">Asset Type</label>
                    <select className="form-select">
                      <option>Stock</option>
                      <option>Crypto</option>
                    </select>
                  </div>

                  <div className="mb-3 d-flex gap-2 flex-wrap">
                    <input type="text" className="form-control flex-grow-1" placeholder="Buy" />
                    <button className="btn btn-outline-secondary flex-shrink-0">Sell</button>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Symbol</label>
                    <select className="form-select">
                      <option>Apple (AAPL)</option>
                      <option>Amazon (AMZN)</option>
                    </select>
                  </div>

                  <div className="mb-3 d-flex gap-2 flex-wrap">
                    <input type="number" className="form-control flex-grow-1" placeholder="Quantity" />
                    <input type="number" className="form-control flex-grow-1" placeholder="Price Per Share" />
                  </div>
                </div>

                {/* Powered by Font Awesome Badge */}
                <div
                  className="mt-3 px-3 py-2 bg-dark text-white rounded-pill d-inline-flex align-items-center"
                  style={{ fontSize: '0.8rem' }}
                >
                  <FontAwesomeIcon icon={faShieldAlt} className="me-2" />
                  Powered by <span className="ms-1 fw-semibold">PLAID</span>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

    </>
  );
}
