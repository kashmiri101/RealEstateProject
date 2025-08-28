import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import 'bootstrap/dist/css/bootstrap.min.css';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';

export default function FAQ() {
  const faqList = [
    "What is a Payment Gateway?",
    "Is there a setup fee?",
    "Does your gateway support international payments?",
    "How do I get started?",
    "Do I need to maintain the system?"
  ];
  return (
    <div>
      {/* FAQ Section  */}
      <section className="faq">
        <div className="container py-5">
          <div className="row align-items-center">
            {/* Left Column - FAQs */}
            <div className="col-lg-6 col-md-12 col-sm-12 mb-4 mb-lg-0">
              <h3 className="mb-4 fw-bold text-center text-lg-start">Frequently Asked Questions</h3>
              <div className="card p-3 border-0 shadow-sm">
                {faqList.map((faq, idx) => (
                  <div
                    key={idx}
                    className="d-flex justify-content-between align-items-center py-3 border-bottom"
                    style={{ cursor: "pointer" }}
                  >
                    <div className="d-flex align-items-center gap-3">
                      <div
                        style={{
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          backgroundColor: "#A78BFA",
                        }}
                      ></div>
                      <span className="small">{faq}</span>
                    </div>
                    <FontAwesomeIcon icon={faChevronRight} color="#A78BFA" />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="col-lg-6 col-md-12 col-sm-12 text-center">
              <img
                src="/images/faq.png"
                alt="FAQ"
                className="img-fluid rounded-4"
                style={{ maxHeight: "300px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
