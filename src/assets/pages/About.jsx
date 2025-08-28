import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import 'bootstrap/dist/css/bootstrap.min.css';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import SwiperCore from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';



function About() {

  SwiperCore.use([Navigation, Pagination, Autoplay]);
  return (
    <>

      {/* section 1  */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">
            {/* Text Content */}
            <Col lg={6} md={12} className="mb-4 mb-lg-0">
              <div>
                <h1>About Us</h1>
                <p>
                  At <a href="" className='text-decoration-none text-dark fw-bold'>Breefa.com</a> is a leading global asset discovery and comparison platform, designed to connect investors, traders, and service seekers with trusted platforms, brokers, and marketplaces across various industries—including crypto, stocks, forex, real estate, commodities, and digital financial services.

                </p>
                <p>
                  Our platform empowers individuals both within Pakistan and internationally by offering smart comparisons, expert reviews, and personalized matching tools. Whether you’re looking to trade digital assets, invest in property, or compare financial service providers, <span><a href="" className='text-decoration-none text-dark fw-bold'>Breefa.com</a></span> helps you find the most suitable option based on your needs, goals, and risk tolerance.
                </p>
                <p>With a mission to bring transparency, simplicity, and trust to complex financial decisions, <span>
                  <a href="" className='text-decoration-none text-dark fw-bold'>Breefa.com</a></span> serves as a bridge between opportunity and action—supporting users at every stage of their investment journey.</p>
              </div>
            </Col>

            {/* Image Content */}
            <Col lg={6} md={12} className="text-center text-lg-end">
              <img src="images/aboutus.jpeg" alt="About Us" className="img-fluid  rounded-5" />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Section 2   */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">
            {/* Text Content */}
            <Col lg={6} md={12} className="mb-4 mb-lg-0">
              <div>
                <h1>Our Mission</h1>
                <h5>Empowering Smarter Investments Across Every Asset Class</h5>
                <p>
                  At <span><a href="" className='text-decoration-none text-dark fw-bold'>Breefa.com</a></span>, our mission is to simplify the world of investing and trading for everyone—from beginners to seasoned investors—by providing transparent, reliable, and easily accessible information. We understand that navigating financial markets, platforms, and investment opportunities can be overwhelming, especially with the growing number of asset classes like stocks, crypto, real estate, forex, and digital services.
                </p>
                <p>
                  <span><a href="" className='text-decoration-none text-dark fw-bold'> Breefa.com</a></span> is your trusted guide to discovering the right platforms, brokers, tools, and services based on your individual goals and risk profile. We strive to break down complex financial concepts, compare service providers, and offer insights that empower you to make informed, confident financial decisions—without unnecessary jargon or hidden agendas.
                </p>
                <p>Whether you're seeking the lowest fees, the best platform features, or expert-level comparisons, <span><a href="" className='text-decoration-none text-dark fw-bold'>Breefa.com </a></span> is built to support your financial journey with clarity, independence, and honesty.</p>
              </div>
            </Col>

            {/* Image Content */}
            <Col lg={6} md={12} className="text-center text-lg-end">
              <img src="images/mission.jpeg" alt="About Us" className="img-fluid rounded-5" />
            </Col>
          </Row>
        </Container>
      </section>

      {/* section 3  */}
      {/* Slider 1  */}
      <section className="career py-5">
        <Container fluid>
          <Swiper
            modules={[Navigation]}
            navigation={{
              nextEl: '.swiper-button-next',
            }}
            slidesPerView={1}
            spaceBetween={20}
            loop={true}
            autoplay={{ delay: 4000 }}
            className="mt-4"
          >
            {/* Slider 1  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/crypto.png"
                      alt="Crypto Coin"
                      className="img-fluid"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Cryptocurrencies <br /> (Digital blockchain assets)</h2>
                    <p>
                      Bitcoin (BTC), Ethereum (ETH), Tether (USDT), and thousands more.
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 2 */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/metals.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Metals<br></br> (Precious and Industrial metals)</h2>
                    <p>
                      Precious: Gold, Silver, Platinum, Palladium<br></br> Industrial: Copper, Aluminum, Nickel, Zinc, Lead, Tin
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 3 */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/commodities.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Energy Commodities <br /> Crude Oil <br /> (WTI, Brent)</h2>
                    <p>
                      Natural Gas, Gasoline, Heating Oil, Coal Uranium
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 4  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/grain.png"
                      alt="Crypto Coin"
                      className="img-fluid"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Agricultural Commodities<br /> Grains: Wheat, Corn, Rice,,<br /> Soybeans, Oats</h2>
                    <p>
                      Soft Commodities: Coffee, Cotton, Cocoa, Sugar, Orange Juice<br /> Livestock: Live Cattle, Lean Hogs, Feeder Cattl
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 5  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/stockIndexes.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Financial Indices (Stock <br /> Indexes)<br /> S&P 500 (USA)</h2>
                    <p>
                      Dow Jones Industrial Average (USA) Nasdaq 100 (USA) <br /> DAX (Germany) FTSE 100 (UK) Nikkei 225 (Japan) Hang Seng <br /> Index (Hong Kong)
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 6  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/forextrading.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Currencies (Forex Trading) <br /> Major pairs (EUR/USD,<br /> GBP/USD,</h2>
                    <p>
                      USD/JPY, etc.) Minor pairs (EUR/GBP, GBP/JPY, etc.)<br /> Exotic pairs (USD/TRY, USD/ZAR, etc.)
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 7  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/stocks.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Stocks (Equities)</h2>
                    <p>
                      Apple (AAPL), Tesla (TSLA), Amazon (AMZN), Microsoft (MSFT),<br /> and all listed companies globally.
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 8  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/bonds.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Bonds</h2>
                    <p>
                      Government Bonds: US Treasury Bonds, UK Gilts, German<br /> Bunds<br /> Corporate Bonds: Issued by companies (e.g., Apple bonds)
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 9  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/etfs.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">ETFs (Exchange Traded <br /> Funds)</h2>
                    <p>
                      SPY (S&P 500 ETF) QQQ (NASDAQ 100 ETF) GLD (Gold ETF)<br /> Various sector, country, and thematic ETFs
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 10  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/mutualfunds.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Mutual Funds</h2>
                    <p>
                      Pooled investment vehicles, managed by fund managers,<br /> covering all sectors (equity funds, bond funds, etc.)
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 11  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/options.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Options</h2>
                    <p>
                      Call and Put Options on stocks, indices, currencies,<br /> commodities.
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 12    */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/futurecontracts.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Futures Contracts</h2>
                    <p>
                      Futures on Oil, Gold, S&P500, Nasdaq, etc. (Standardized<br /> contracts for future delivery)
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 13   */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/cfds.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">CFDs (Contracts for<br /> Difference)</h2>
                    <p>
                      Popular outside the US. Trade price movements without<br /> owning the underlying asset (stocks, crypto, forex,<br /> commodities).
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 14   */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/drectinvestment.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Real Estate Assets (REITs &<br /> Direct Investment)</h2>
                    <p>
                      Real Estate Investment Trusts (publicly traded)<br /> Direct property buying and selling globally
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 15   */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/cd.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Commodities Derivatives</h2>
                    <p>
                      Swaps, forwards, options based on commodities
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}

            {/* Slider 17  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/art.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Art and Collectibles</h2>
                    <p>
                      Rare art, NFTs, vintage cars, wine, and other tangible investments.
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 18  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/private.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Private Equity and Venture<br /> Capital</h2>
                    <p>
                      Investment in private companies and startups (pre-IPO)
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 19  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/hedge.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Hedge Funds and<r /> Alternative Investments</h2>
                    <p>
                      Non-traditional investments strategies (long/short equity,<br /> arbitrage, global macro)
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
            {/* Slider 20  */}
            {[1].map((slide) => (
              <SwiperSlide key={slide}>
                <Row className="align-items-center justify-content-center px-5" style={{ minHeight: '80vh' }}>
                  <Col md={6} className="text-center mb-4 mb-md-0">
                    <img
                      src="/images/Slider1/percious.png"
                      alt="Crypto Coin"
                      className="img-fluid w-50"
                    />
                  </Col>
                  <Col md={6} className="position-relative">
                    <h5 className="text-warning">Your gateway to the global economy</h5>
                    <h2 className="fw-bold mt-2">Precious Gemstones</h2>
                    <p>
                      Diamonds, Emeralds, Rubies, Sapphires (physical commodities)
                    </p>
                    <Button className="mt-3 px-4 py-2" style={{ background: "#2F7478" }}>Get it now</Button>

                    {/* Right Arrow Navigation Button */}
                    <div
                      className="swiper-button-next custom-nav-btn"
                    >
                      <FontAwesomeIcon icon={faChevronRight} />
                    </div>

                  </Col>
                </Row>

              </SwiperSlide>
            ))}
          </Swiper>

        </Container>
      </section>







    </>
  )
}
export default About;
