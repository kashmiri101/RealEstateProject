import React from 'react'
import { Container, Row, Col, Table } from "react-bootstrap";

export default function ComapreBrokers() {
  const data = [
    {
      title: "Fees",
      rows: [
        ["Price (Year)", "+3%", "3%", "+3%", "+3%", "3%"],
        ["CYR (1Y)", "97%", "99%", "90%", "90%", "90%"],
        ["Earning Dividend", "87", "97", "91", "91", "91"],
        ["Dividend Payout Ratio", "91.1", "58.07", "74.1", "74.1", "74.1"],
        ["Split Cost (Purchase)", "82", "103", "89", "91", "96"],
        ["Withdrawals Fee", "9%", "9%", "9%", "9%", "9%"],
        ["Discounts", "5%", "5%", "5%", "5%", "5%"],
        ["Insurity Rating", "Yes", "Yes", "No", "No", "No"],
      ],
    },
    {
      title: "Safety",
      rows: [
        ["Security Level", "High", "Medium", "High", "High", "Medium"],
        ["Audit Compliance", "Yes", "No", "Yes", "Yes", "Yes"],
        ["Verified Drivers", "Yes", "Yes", "Yes", "No", "No"],
      ],
    },

    {
      title: "Deposit & Withdraw",
      rows: [
        ["Minimum Deposit", "$100", "$200", "$150", "$100", "$250"],
        ["Maximum Deposit", "$10,000", "$15,000", "$12,000", "$11,000", "$14,000"],
        ["Deposit Fee", "Free", "1%", "Free", "0.5%", "Free"],
        ["Minimum Withdrawal", "$50", "$100", "$75", "$60", "$90"],
        ["Maximum Withdrawal", "$5,000", "$7,000", "$6,000", "$6,500", "$6,800"],
        ["Withdrawal Fee", "1%", "1.5%", "1%", "2%", "1%"],
        ["Processing Time", "1 Day", "2 Days", "1 Day", "3 Days", "2 Days"],
      ],
    },
    {
      title: "Platform and Experience",
      rows: [
        ["Mobile App", "Yes", "Yes", "Yes", "Yes", "No"],
        ["Web Platform", "Yes", "Yes", "No", "Yes", "Yes"],
        ["API Access", "Yes", "No", "No", "Yes", "Yes"],
        ["Uptime Guarantee", "99%", "98%", "95%", "99%", "96%"],
        ["Multi-language", "Yes", "Yes", "No", "Yes", "Yes"],
      ],
    },

  ];
  return (
    <>
      <div>
        <section className="main py-5">
          <div className="text-center  p-4" style={{ background: "#B8D7D9" }}>
            <h4>Compare Online Brokers</h4>
          </div>
          <div className="py-5 main-detail">
            <Container>
              <Row className="text-center gy-3">
                <Col className="col-lg-4 col-md-4 col-sm-12 col-12">
                  <div>
                    <span className="text-primary">Pin Our Hide Broker</span>
                  </div>
                </Col>
                <Col className="col-lg-4 col-md-4 col-sm-12 col-12">
                  <div>
                    <span>1.5 Broker (Out of 70 available in United Kindom)</span>
                  </div>
                </Col>
                <Col className="col-lg-4 col-md-4 col-sm-12 col-12">
                  <div className="ms-5">
                    <span>Sort By</span>
                    <button className="btn border px-4 ms-2 btn-sm text-primary border-primary">
                      Filter Broker
                    </button>
                  </div>
                </Col>
              </Row>
              <hr />
              <Row className="gy-3 mt-5">
                <Col className="col-lg-3 col-md-6 col-sm-12 col-12">
                  <div
                    className="card p-3 border-0"
                    style={{ background: "none" }}
                  >
                    <div className="card-head text-center">
                      <img src="images/interactive.jpg" alt="" className='img-fluid w-25' />
                    </div>
                    <div className="card-body">
                      <h5 className="text-center">Interactive Brokers</h5>
                      <hr />
                    </div>
                    <div className="ms-3" style={{ lineHeight: "35px" }}>
                      <span>
                        <i className="fa fa-solid fa-star text-success"></i>{" "}
                        Score: 4.9/5
                      </span>
                      <br></br>
                      <span>
                        <i className="fa fa-solid fa-share text-success"></i>{" "}
                        Popularity: 4.9/5
                      </span>
                      <br></br>
                      <span>
                        <i className="fa fa-solid fa-check-circle text-success"></i>{" "}
                        Available in UK
                      </span>
                      <br></br>
                      <span>
                        <i className="fa fa-solid fa-arrows-rotate text-success"></i>{" "}
                        Update March 2025
                      </span>
                      <hr />
                      <div>
                        <button className="btn px-5 btn-sm" style={{ background: "#3B7F84", color: "white" }}>
                          Visit Broker
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col className="col-lg-3 col-md-6 col-sm-12 col-12">
                  <div
                    className="card p-3 border-0"
                    style={{ background: "none" }}
                  >
                    <div className="card-head text-center">
                      <img src="images/saxo.jpg" alt="" className='img-fluid w-25' />
                    </div>
                    <div className="card-body">
                      <h5 className="text-center">Saxo</h5>
                      <hr />
                    </div>
                    <div className="ms-3" style={{ lineHeight: "35px" }}>
                      <span>
                        <i className="fa fa-solid fa-star text-success"></i>{" "}
                        Score: 4.9/5
                      </span>
                      <br></br>
                      <span>
                        <i className="fa fa-solid fa-share text-success"></i>{" "}
                        Popularity: 4.9/5
                      </span>
                      <br></br>
                      <span>
                        <i className="fa fa-solid fa-check-circle text-success"></i>{" "}
                        Available in UK
                      </span>
                      <br></br>
                      <span>
                        <i className="fa fa-solid fa-arrows-rotate text-success"></i>{" "}
                        Update March 2025
                      </span>
                      <hr />
                      <div>
                        <button className="btn px-5 btn-sm" style={{ background: "#3B7F84", color: "white" }}>
                          Visit Broker
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col className="col-lg-3 col-md-6 col-sm-12 col-12">
                  <div
                    className="card p-3 border-0"
                    style={{ background: "none" }}
                  >
                    <div className="card-head text-center">
                      <img src="images/etoro.png" alt="" className='img-fluid w-25' />
                    </div>
                    <div className="card-body">
                      <h5 className="text-center">Etoro</h5>
                      <hr />
                    </div>
                    <div className="ms-3" style={{ lineHeight: "35px" }}>
                      <span>
                        <i className="fa fa-solid fa-star text-success"></i>{" "}
                        Score: 4.9/5
                      </span>
                      <br></br>
                      <span>
                        <i className="fa fa-solid fa-share text-success"></i>{" "}
                        Popularity: 4.9/5
                      </span>
                      <br></br>
                      <span>
                        <i className="fa fa-solid fa-check-circle text-success"></i>{" "}
                        Available in UK
                      </span>
                      <br></br>
                      <span>
                        <i className="fa fa-solid fa-arrows-rotate text-success"></i>{" "}
                        Update March 2025
                      </span>
                      <hr />
                      <div>
                        <button className="btn px-5 btn-sm" style={{ background: "#3B7F84", color: "white" }}>
                          Visit Broker
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col className="col-lg-3 col-md-6 col-sm-12 col-12">
                  <div
                    className="card p-3 border-0"
                    style={{ background: "none" }}
                  >
                    <div className="card-head text-center">
                      <img src="images/xtb.png" alt="" className='img-fluid w-25' />
                    </div>
                    <div className="card-body">
                      <h5 className="text-center">XTB</h5>
                      <hr />
                    </div>
                    <div className="ms-3" style={{ lineHeight: "35px" }}>
                      <span>
                        <i className="fa fa-solid fa-star text-success"></i>{" "}
                        Score: 4.9/5
                      </span>
                      <br></br>
                      <span>
                        <i className="fa fa-solid fa-share text-success"></i>{" "}
                        Popularity: 4.9/5
                      </span>
                      <br></br>
                      <span>
                        <i className="fa fa-solid fa-check-circle text-success"></i>{" "}
                        Available in UK
                      </span>
                      <br></br>
                      <span>
                        <i className="fa fa-solid fa-arrows-rotate text-success"></i>{" "}
                        Update March 2025
                      </span>
                      <hr />
                      <div>
                        <button className="btn px-5 btn-sm" style={{ background: "#3B7F84", color: "white" }}>
                          Visit Broker
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
              <Row className="mt-5">
                <Col className="col-lg-12">
                  {data.map((section, idx) => (
                    <div key={idx} className="mb-5 border rounded">
                      <div className="bg-success bg-opacity-25 ps-3 py-2 fw-bold text-success">
                        {section.title}
                      </div>
                      {section.rows.length > 0 && (
                        <Table responsive className="mb-0 no-border">
                          <tbody>
                            {section.rows.map((row, i) => (
                              <tr key={i}>
                                {row.map((cell, j) => (
                                  <td
                                    key={j}
                                    className={
                                      cell === "No"
                                        ? "text-danger"
                                        : cell === "Yes"
                                          ? "text-success"
                                          : ""
                                    }
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      )}
                    </div>
                  ))}
                </Col>
                <Col className="col-lg-3 col-md-6 col-sm-12 col-12">
                  <div
                    className="card p-3 border-0"
                    style={{ background: "none" }}
                  >
                    <div className="d-flex">
                      <div className="card-head text-center mt-3">
                        <img src="images/interactive.jpg" alt="" className='img-fluid w-50' />
                      </div>
                      <div className="card-body">
                        <h5 className="text-center" >Interactive Brokers</h5>
                      </div>
                    </div>
                    <div className="ms-3" style={{ lineHeight: "35px" }}>
                      <div>
                        <button className="btn px-5 btn-sm" style={{ background: "#3B7F84", color: "white" }}>
                          Visit Broker
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col className="col-lg-3 col-md-6 col-sm-12 col-12">
                  <div
                    className="card p-3 border-0"
                    style={{ background: "none" }}
                  >
                    <div className="d-flex">
                      <div className="card-head text-center mt-3">
                        <img src="images/saxo.jpg" alt="" className='img-fluid w-50' />
                      </div>
                      <div className="card-body">
                        <h5 className="text-center" style={{ marginRight: "70px" }} >Saxo</h5>
                      </div>
                    </div>
                    <div className="ms-3 mt-4" style={{ lineHeight: "35px" }}>
                      <div>
                        <button className="btn px-5 btn-sm" style={{ background: "#3B7F84", color: "white" }}>
                          Visit Broker
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col className="col-lg-3 col-md-6 col-sm-12 col-12">
                  <div
                    className="card p-3 border-0"
                    style={{ background: "none" }}
                  >
                    <div className="d-flex">
                      <div className="card-head text-center mt-3">
                        <img src="images/etoro.png" alt="" className='img-fluid w-50' />
                      </div>
                      <div className="card-body">
                        <h5 className="text-center" style={{ marginRight: "70px" }} >Etero</h5>
                      </div>
                    </div>
                    <div className="ms-3 mt-4" style={{ lineHeight: "35px" }}>
                      <div>
                        <button className="btn px-5 btn-sm" style={{ background: "#3B7F84", color: "white" }}>
                          Visit Broker
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
                <Col className="col-lg-3 col-md-6 col-sm-12 col-12">
                  <div
                    className="card p-3 border-0"
                    style={{ background: "none" }}
                  >
                    <div className="d-flex">
                      <div className="card-head text-center mt-3">
                        <img src="images/xtb.png" alt="" className='img-fluid w-50' />
                      </div>
                      <div className="card-body">
                        <h5 className="text-center" style={{ marginRight: "70px" }} >XTB</h5>
                      </div>
                    </div>
                    <div className="ms-3 mt-4" style={{ lineHeight: "35px" }}>
                      <div>
                        <button className="btn px-5 btn-sm" style={{ background: "#3B7F84", color: "white" }}>
                          Visit Broker
                        </button>
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
            </Container>
          </div>
        </section>
      </div>

    </>
  )
}
