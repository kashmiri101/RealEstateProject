import { useState, useEffect } from 'react'
import { Container, Row, Col, Button, Modal, Form } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import 'bootstrap/dist/css/bootstrap.min.css';
import { faArrowRight, faCheck, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { faSquareInstagram, faLinkedin, faSquareFacebook, faSquareXTwitter } from "@fortawesome/free-brands-svg-icons";
import SwiperCore from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';


function App() {
  const cityLocationMap = {
    Lahore: [],
    Karachi: [],
    Islamabad: [],
    Rawalpindi: [],
    Multan: [],
    Faisalabad: [],
    Peshawar: [],
    Gujranwala: [],
    Sialkot: [],
    Hyderabad: [],
    Quetta: [],
    Bahawalpur: [],
    Sargodha: [],
    Sahiwal: [],
    Abbottabad: [],
    Murree: [],
    WahCantt: [],
    Mardan: [],
    Mansehra: [],
    Jhelum: [],
    AhmedpurEast: [],
    Arifwala: [],
    Attock: [],
    Bannu: [],
    Batkhela: [],
    Bhakkar: [],
    Burewala: [],
    Chakwal: [],
    Charsadda: [],
    Chiniot: [],
    Dadu: [],
    Daska: [],
    DeraGhaziKhan: [],
    DeraIsmailKhan: [],
    Gawadar: [],
    Gujrat: [],
    Hafizabad: [],
    Haripur: [],
    Jacobabad: [],
    Jaranwala: [],
    Jhang: [],
    Kamoke: [],
    Kasur: [],
    Khairpur: [],
    Khanewal: [],
    Khanpur: [],
    Khushab: [],
    Kohat: [],
    KotAddu: [],
    Kotli: [],
    Layyah: [],
    Lodhran: [],
    MandiBahauddin: [],
    MianChannu: [],
    Mianwali: [],
    MirpurAJK: [],
    MirpurKhas: [],
    Muzaffargarh: [],
    MuzaffarabadAJK: [],
    NankanaSahib: [],
    Narowal: [],
    Nawabshah: [],
    Okara: [],
    Pakpattan: [],
    RahimYarKhan: [],
    Sadiqabad: [],
    Sheikhupura: [],
    Shikarpur: [],
    Sukkur: [],
    Swabi: [],
    Swat: [],
    TandoAdam: [],
    TandoAllahyar: [],
    Taxila: [],
    TobaTekSingh: [],
    Vehari: []
  };


  const assetsData = {
    "1. Stock Market Assets": [
      "Individual Company Stocks (e.g., Apple, Tesla)",
      "Stock Indices (e.g., S&P 500, Dow Jones, NASDAQ, KSE-100)",
      "ETFs (Exchange Traded Funds)",
      "REITs (Real Estate Investment Trusts)",
      "Preferred Shares"
    ],
    "2. Commodities": [
      "🛢️ Crude Oil (WTI, Brent)",
      "🔋 Natural Gas",
      "🌾 Agriculture: Wheat, Corn, Coffee, Cotton, Sugar",
      "Metals: Gold, Silver, Copper, Platinum",
      "🐄 Livestock: Cattle, Hogs"
    ],
    "3. Forex (Foreign Exchange)": [
      "Major Currency Pairs: EUR/USD, GBP/USD, USD/JPY, USD/CHF",
      "Minor Currency Pairs (e.g., EUR/JPY, GBP/CAD)",
      "Exotic Pairs (e.g., USD/PKR, EUR/TRY)"
    ],
    "4. Cryptocurrencies": [
      "Bitcoin (BTC)", "Ethereum (ETH)", "Binance Coin (BNB)",
      "Solana (SOL)", "Ripple (XRP)", "Dogecoin (DOGE)",
      "Shiba Inu (SHIB)", "Polygon (MATIC)", "Avalanche (AVAX)",
      "Stablecoins (USDT, USDC, DAI)"
    ],
    "5. Derivatives": [
      "Futures (Oil, Gold, Bitcoin, S&P500)",
      "Options (Stock/ETF Options)",
      "Swaps (usually institutional)",
      "CFDs (Contracts for Difference)"
    ],
    "6. Bonds": [
      "Government Bonds (US Treasury, Eurobond, PIBs)",
      "Corporate Bonds", "Municipal Bonds", "Sukuk (Islamic Bonds)"
    ],
    "7. Real Estate": [
      "Tokenized Real Estate",
      "Real Estate Investment Platforms (e.g., Fundrise, SmartCrowd)",
      "Commercial & Residential REITs",
      "Property Auctions"
    ],
    "8. Digital & Web Assets": [
      "NFTs (Art, Game Assets)", "Domain Names", "Websites",
      "Mobile Apps", "Social Media Accounts (tradable under private agreements)"
    ],
    "9. Collectibles": [
      "Art", "Rare Coins", "Trading Cards (e.g., Pokémon, Sports Cards)",
      "Watches", "Antiques"
    ],
    "10. Other Emerging Assets": [
      "Carbon Credits", "Music Royalties", "Film Shares (Crowd investing platforms)",
      "Patents & Licenses", "Tokenized Stocks & Funds"
    ]
  };


  const [selectedCity, setSelectedCity] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [filteredLocations, setFilteredLocations] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState("");
  const [selectedTradeType, setSelectedTradeType] = useState("");

  // Debounced query
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBroker, setSelectedBroker] = useState('');

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleSelectChange = (e) => {
    setSelectedBroker(e.target.value);
  };

  const handleSubmit = () => {
    if (selectedBroker) {
      alert(`You selected: ${selectedBroker}`);
      handleCloseModal();
    } else {
      alert('Please select a broker.');
    }
  };

  const [activeStep, setActiveStep] = useState(3);


  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(locationInput);
    }, 500); // Delay for debouncing input

    return () => clearTimeout(timer);
  }, [locationInput]);

  useEffect(() => {
    const fetchLocations = async () => {
      if (debouncedQuery.length < 2 || !selectedCity) {
        setFilteredLocations([]);
        return;
      }

      const query = `${debouncedQuery}, ${selectedCity}, Pakistan`;
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        query
      )}&limit=500`;

      try {
        const response = await fetch(url, {
          headers: {
            'Accept-Language': 'en',
            'User-Agent': 'YourAppName (your@email.com)' // Nominatim recommends identifying yourself
          }
        });
        const data = await response.json();
        const locations = data.map((item) => item.display_name);
        setFilteredLocations(locations);
      } catch (error) {
        console.error("Location fetch error:", error);
        setFilteredLocations([]);
      }
    };

    fetchLocations();
  }, [debouncedQuery, selectedCity]);

  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
    setLocationInput("");
    setFilteredLocations([]);
  };

  const handleLocationInput = (e) => {
    setLocationInput(e.target.value);
  };

  const handleLocationClick = (location) => {
    setLocationInput(location);
    setFilteredLocations([]);
  };






  // Slider 1 
  SwiperCore.use([Navigation, Pagination, Autoplay]);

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
  const brokers = [
    {
      src: "/images/AKD.png",
      alt: "AKD",
      name: "AKD Securities Ltd.",
      link: "https://www.akdtrade.com",
    },
    {
      src: "/images/JSG.png",
      alt: "JSG",
      name: "JS Global Capital Ltd.",
      link: "https://www.jsgcl.com",
    },
    {
      src: "/images/ahl-logo-new.png",
      alt: "AHL",
      name: "Arif Habib Ltd.",
      link: "https://www.arifhabibltd.com",
    },
    {
      src: "/images/AlMezan.svg",
      alt: "Al Meezan",
      name: "Al Meezan Investment Management Ltd.",
      link: "https://www.almeezangroup.com",
    },
    {
      src: "/images/MRA.png",
      alt: "MRA",
      name: "MRA Securities Ltd.",
      link: "https://www.mrasecurities.com",
    },
    {
      src: "/images/zafar-stocks-logo.jpg",
      alt: "ZSL",
      name: "Zafar Securities (ZSL)",
      link: "https://zsl.com.pk",
    },
    {
      src: "/images/kasb.png",
      alt: "KASB",
      name: "Interactive Securities (formerly KASB Securities)",
      link: "https://www.kasb.com",
    },
    {
      src: "/images/bma.png",
      alt: "BMA",
      name: "BMA Capital Management Ltd.",
      link: "https://www.bmacapital.com",
    },
    {
      src: "/images/inves.png",
      alt: "IFSL",
      name: "Invest & Finance Securities Ltd.",
      link: "https://www.ifsl.com.pk",
    },
    {
      src: "/images/IGISecurities-Logo.jpg",
      alt: "IGI",
      name: "IGI Securities",
      link: "https://www.igisecurities.com.pk",
    },
  ];
  return (
    <>
      <main>

        {/* Section 1  */}
        {/* Hero Section */}
        <section className='hero py-5'>
          <Container>
            <Row className='justify-content-center text-center'>
              <Col lg={10}>
                <div className="p-4 rounded text-white" style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}>
                  <Form>
                    <Row className="g-3">
                      {/* City */}
                      <Col sm={6} md={4} lg={3}>
                        <Form.Select
                          value={selectedCity}
                          onChange={handleCityChange}
                          className="form-control"
                        >
                          <option value="">Select City</option>
                          {Object.keys(cityLocationMap).map((city) => (
                            <option key={city} value={city}>
                              {city}
                            </option>
                          ))}
                        </Form.Select>
                      </Col>

                      {/* Location */}
                      <Col sm={6} md={4} lg={7} style={{ position: "relative" }}>
                        <Form.Control
                          type="text"
                          placeholder="Enter Location"
                          value={locationInput}
                          onChange={handleLocationInput}
                          autoComplete="off"
                        />
                        {filteredLocations.length > 0 && (
                          <div
                            className="border rounded bg-white text-dark position-absolute w-100 shadow"
                            style={{
                              maxHeight: "200px",
                              overflowY: "auto",
                              zIndex: 1000,
                            }}
                          >
                            {filteredLocations.map((loc, i) => (
                              <div
                                key={i}
                                onClick={() => handleLocationClick(loc)}
                                className="px-3 py-2 location-option border-bottom"
                                style={{ cursor: "pointer" }}
                              >
                                {loc}
                              </div>
                            ))}
                          </div>
                        )}
                      </Col>

                      {/* Button */}
                      <Col sm={6} md={4} lg={2}>
                        <Button variant="success" className="w-100 p-2 shadow-none" style={{ background: "#3B7F84" }}>
                          FIND
                        </Button>
                      </Col>

                      {/* Asset Type */}
                      <Col sm={6} md={4} lg={4}>
                        <Form.Select
                          className="p-2 shadow-none"
                          value={selectedAsset}
                          onChange={(e) => {
                            setSelectedAsset(e.target.value);
                            setSelectedTradeType("");
                          }}
                        >
                          <option value="">Assets Type</option>
                          {Object.keys(assetsData).map((category, index) => (
                            <option key={index} value={category}>
                              {category}
                            </option>
                          ))}
                        </Form.Select>
                      </Col>

                      {/* Trade Type */}
                      <Col sm={6} md={4} lg={4}>
                        <Form.Select
                          className="p-2 shadow-none"
                          value={selectedTradeType}
                          onChange={(e) => setSelectedTradeType(e.target.value)}
                          disabled={!selectedAsset}
                        >
                          <option value="">Trade Type</option>
                          {selectedAsset &&
                            assetsData[selectedAsset].map((item, i) => (
                              <option key={i} value={item}>
                                {item}
                              </option>
                            ))}
                        </Form.Select>
                      </Col>

                      {/* All */}
                      <Col sm={6} md={4} lg={4}>
                        <Form.Select aria-label="Companies" className="p-2 shadow-none">
                          <option>All</option>
                        </Form.Select>
                      </Col>
                    </Row>
                  </Form>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Section 2  */}
        {/* Top Matches Section */}
        <section className="matches py-5">
          <Container>
            <div className="text-center mt-3">
              <h2 className="fw-bold">Top-Rated Stock Exchange Brokers</h2>
            </div>
            <Row className="gy-4 mt-4">
              <Col lg={12}>
                {/* Unique navigation buttons for STOCK section */}
                <div className="d-flex justify-content-between mt-4 mb-3">
                  <Button
                    className="stock-swiper-button-prev text-light"
                    variant="outline-success"
                    style={{ background: "#3B7F84" }}
                  >
                    ← Prev
                  </Button>
                  <Button
                    className="stock-swiper-button-next text-light"
                    variant="outline-success"
                    style={{ background: "#3B7F84" }}
                  >
                    Next →
                  </Button>
                </div>

                <Swiper
                  modules={[Navigation, Autoplay]}
                  navigation={{
                    nextEl: ".stock-swiper-button-next",
                    prevEl: ".stock-swiper-button-prev",
                  }}
                  loop={true}
                  autoplay={{ delay: 3000 }}
                  spaceBetween={20}
                  className="h-100"
                  breakpoints={{
                    0: {
                      slidesPerView: 1,
                    },
                    576: {
                      slidesPerView: 2,
                    },
                    768: {
                      slidesPerView: 3,
                    },
                    992: {
                      slidesPerView: 4,
                    },
                  }}
                >
                  {brokers.map((broker, index) => (
                    <SwiperSlide key={`slide-${index}`}>
                      <div
                        className="bg-white rounded-4 p-4 text-center h-100"
                        style={{
                          border: "2px solid #3B7F84", // ✅ Custom border color
                        }}
                      >
                        <img
                          src={broker.src}
                          alt={broker.alt}
                          className="img-fluid"
                          style={{ maxHeight: "50px", objectFit: "contain" }}
                        />
                        <a
                          href={broker.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="d-block text-dark fw-bold mt-4 fs-6 broker-link text-decoration-none text-center"
                        >
                          {broker.name}
                        </a>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </Col>
            </Row>

            <style>{`
      .broker-link {
        transition: color 0.3s ease, transform 0.3s ease;
      }
      .broker-link:hover {
        color: #0d6efd;
        text-decoration: underline;
        transform: scale(1.03);
      }
    `}</style>
          </Container>
        </section>

        {/* Section 3  */}
        {/* Top Matches Section */}
        <section className='matches py-5'>
          <Container className='py-3'>
            <div className='text-center'>
              <h2 className='fw-bold'>Top-Rated Crypto Brokers</h2>
            </div>
            <Row className='gy-4 mt-4'>
              <Col lg={12}>
                {/* Unique Swiper Arrow Buttons */}
                <div className="d-flex justify-content-between mt-4 mb-3">
                  <Button
                    className="crypto-swiper-button-prev text-light"
                    variant="outline-success"
                    style={{ background: "#3B7F84" }}
                  >
                    ← Prev
                  </Button>
                  <Button
                    className="crypto-swiper-button-next text-light"
                    variant="outline-success"
                    style={{ background: "#3B7F84" }}
                  >
                    Next →
                  </Button>
                </div>

                <Swiper
                  modules={[Navigation]}
                  navigation={{
                    nextEl: '.crypto-swiper-button-next',
                    prevEl: '.crypto-swiper-button-prev',
                  }}
                  loop={true}
                  autoplay={{ delay: 4000 }}
                  spaceBetween={20}
                  className="h-100"
                  breakpoints={{
                    0: { slidesPerView: 1 },
                    480: { slidesPerView: 1.2 },
                    576: { slidesPerView: 2 },
                    768: { slidesPerView: 3 },
                    992: { slidesPerView: 4 },
                  }}
                >
                  {[
                    {
                      src: "/images/binance.png",
                      alt: "binance",
                      name: "Binance",
                      link: "https://www.binance.com/en",
                    },
                    {
                      src: "/images/okx-logo-black-and-white.jpg",
                      alt: "okx",
                      name: "OKX (formerly OKEx)",
                      link: "https://www.okx.com/",
                    },
                    {
                      src: "/images/kucoin.svg",
                      alt: "kucoin",
                      name: "KuCoin",
                      link: "https://www.kucoin.com/",
                    },
                    {
                      src: "/images/bybit-logo.png",
                      alt: "Bybit",
                      name: "Bybit",
                      link: "https://www.bybit.com/en/",
                    },
                    {
                      src: "/images/bitget.png",
                      alt: "bitget",
                      name: "Bitget",
                      link: "https://www.bitget.com/",
                    },
                    {
                      src: "/images/htx.PNG",
                      alt: "htx",
                      name: "Huobi (now HTX)",
                      link: "https://www.htx.com/",
                    },
                    {
                      src: "/images/crypto.png",
                      alt: "cdc",
                      name: "Crypto.com",
                      link: "https://crypto.com/",
                    },
                  ].map((broker, index) => (
                    <SwiperSlide key={`slide-${index}`} className="h-100">
                      <div
                        className="bg-white rounded-4 p-4 d-flex flex-column justify-content-center align-items-center text-center h-100"
                        style={{
                          minHeight: "180px",
                          border: "2px solid #3B7F84", // ✅ Custom border color
                        }}
                      >
                        <img
                          src={broker.src}
                          alt={broker.alt}
                          className="img-fluid mb-3"
                          style={{ maxWidth: "100px", height: "auto", objectFit: "contain" }}
                        />
                        <a
                          href={broker.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="d-block text-dark fw-bold fs-6 broker-link text-decoration-none"
                        >
                          {broker.name}
                        </a>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                {/* Link hover effect */}
                <style>{`
      .broker-link {
        transition: color 0.3s ease, transform 0.3s ease;
      }
      .broker-link:hover {
        color: #0d6efd;
        text-decoration: underline;
        transform: scale(1.03);
      }

      @media (max-width: 576px) {
        .crypto-swiper-button-prev,
        .crypto-swiper-button-next {
          font-size: 20px;
          padding: 6px 12px;
        }
      }
    `}</style>
              </Col>
            </Row>

          </Container>
        </section>

        {/* section 4  */}
        <section className="career py-5">
          <Container>
            <div className='text-center'>
              <h2 className="fw-bold mb-3 text-center">Top-Rated Forex Brokers</h2>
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
                      className="bg-white rounded-4 p-4 h-100 text-center"
                      style={{
                        border: "2px solid #3B7F84", // ✅ Your custom border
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
                          style={{ fontSize: '12px', fontWeight: '500', background: "#3B7F84" }}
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
                          <small className="text-dark">{broker.rating}</small>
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
                          className="d-block text-dark mt-2 small text-decoration-underline"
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


        {/* section 5*/}
        {/* Rate-brokers Section  */}
        <section className="matched-brokers py-5">
          <Container>
            <div className="card p-2" style={{ background: "#F8FAFC" }}>
              <div className="card-body">
                <Row className="gy-4 align-items-center">
                  {/* Text on the left */}
                  <Col lg={7} md={6} sm={12}>
                    <div className='ms-3'>
                      <h2>How We Evaluate Brokers</h2>
                      <p>At Breefa, our mission is to guide you in choosing the best online broker by simplifying your decision-making process. All the insights and reviews on Breefa are built on accurate data and independent analysis. Our rating system is continuously updated to reflect the latest changes and ensure precise evaluations of all broker services.
                      </p>
                    </div>
                    <div className='row gy-4'>
                      <div className='col-lg-6 col-md-6 col-sm-12 col-12'>
                        <div className='d-flex gap-1'>
                          <div className='ms-3'>
                            <FontAwesomeIcon icon={faCheck} className='bg-success text-light rounded-pill' />
                          </div>
                          <div>
                            <span>Information gathered directly</span>
                          </div>

                        </div>
                      </div>
                      <div className='col-lg-6 col-md-6 col-sm-12 col-12'>
                        <div className='d-flex gap-1'>
                          <div className='ms-3'>
                            <FontAwesomeIcon icon={faCheck} className='bg-success text-light rounded-pill' />
                          </div>
                          <div>
                            <span>Based on 800+ evaluation factors</span>
                          </div>

                        </div>

                      </div>
                      <div className='col-lg-6 col-md-6 col-sm-12 col-12'>
                        <div className='d-flex gap-1'>
                          <div className='ms-3'>
                            <FontAwesomeIcon icon={faCheck} className='bg-success text-light rounded-pill' />
                          </div>
                          <div>
                            <span> Covering over 200 broker platforms</span>
                          </div>

                        </div>

                      </div>
                      <div className='col-lg-6 col-md-6 col-sm-12 col-12'>
                        <div className='d-flex gap-1'>
                          <div className='ms-3'>
                            <FontAwesomeIcon icon={faCheck} className='bg-success text-light rounded-pill' />
                          </div>
                          <div>
                            <span>Using more than 80,000 data points</span>
                          </div>

                        </div>

                      </div>

                    </div>
                    <div className='ms-3 mt-3'>
                      <h6>With over a decade of financial market experience, we also integrate valuable input from our users to improve our reviews.</h6>
                    </div>
                    <div className='mt-3 ms-3'>
                      <button className='btn mt-1 text-light' style={{ background: "#3B7F84" }}>Learn more about our evaluation process ➜
                      </button>
                    </div>



                  </Col>

                  {/* Image on the right */}
                  <Col lg={5} md={6} sm={12} className="text-center">
                    <img src="images/rate-brokers.png" alt="rate Brokers" className="img-fluid rounded-5" />
                  </Col>
                </Row>
              </div>
            </div>
          </Container>
        </section>

        {/* section 6  */}
        {/* Slider 1  */}
        <section className="career py-5">
          <Container fluid>
            <div className='text-center'>
              <h2 className='fw-bold'>ACCESS GLOBAL MARKETS IN ONE PLACE</h2>
            </div>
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

        {/* Section 9  */}
        {/* tracking section  */}
        <section className='tracking py-5' style={{ background: "#EFF8FF" }}>
          <Container>
            <Row className='gy-4 align-items-center'>
              {/* Text Column */}
              <Col lg={6} md={12}>
                <div className='h-100 d-flex flex-column justify-content-center text-center text-md-start px-3'>
                  <h2 className='fw-bold'>Get a clear view of your entire portfolio</h2>
                  <p>Track all your accounts in one place and get a full picture of your investments.</p>
                  <div>
                    <button className='btn text-primary fw-semibold'>
                      Start Tracking Now
                      <FontAwesomeIcon icon={faArrowRight} className='ms-1' />
                    </button>
                  </div>
                </div>
              </Col>

              {/* Image Column */}
              <Col lg={6} md={12} className='text-center'>
                <img src="images/tracking.png" alt="Tracking" className='img-fluid w-75 w-md-50' />
              </Col>
            </Row>
          </Container>
        </section>

        {/* section 10  */}
        {/* AI section  */}
        <section className='AI py-5' style={{ background: "#7AB5AA" }}>
          <Container>
            <Row className='gy-4 align-items-center'>
              {/* Text Column */}
              <Col lg={6} md={12}>
                <div className='h-100 d-flex flex-column justify-content-center text-center text-md-start px-3'>
                  <h2 className='text-light fw-bold'>
                    GET INSTANT <span className='text-dark'>ANSWERS 24/7</span> – POWERED By AI
                  </h2>
                  <p className='text-light'>
                    Meet Nuri AI – your 24/7 investing assistant for broker recommendations,
                    finance answers, and smarter investment decisions.
                  </p>
                  <div>
                    <button className='btn text-light fw-semibold mt-2' style={{ background: "#388287" }}>
                      Ask AI Now
                    </button>
                  </div>
                </div>
              </Col>

              {/* Image Column */}
              <Col lg={6} md={12} className='text-center'>
                <img src="images/AI.png" alt="AI Assistant" className='img-fluid w-75 w-md-50' />
              </Col>
            </Row>
          </Container>
        </section>

        {/* section 11  */}
        {/* Titanium Section  */}
        <section className="career py-5">
          <Container>
            <div className='text-center'>
              <h2 className="fw-bold mb-3 text-center">Top-Rated Forex Brokers</h2>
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
                      className="bg-white rounded-4 p-4 h-100 text-center"
                      style={{
                        border: "2px solid #3B7F84", // ✅ Your custom border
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
                          style={{ fontSize: '12px', fontWeight: '500', background: "#3B7F84" }}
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
                          <small className="text-dark">{broker.rating}</small>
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
                          className="d-block text-dark mt-2 small text-decoration-underline"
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


        {/* section 12  */}
        {/* Discover Section  */}
        <section className='discover py-5' style={{ background: "#EFF8FF" }}>
          <Container>
            <Row className='gy-4 align-items-center'>
              {/* Text Column */}
              <Col lg={6} md={12} className="text-center text-md-start px-3">
                <div className='pt-md-5' style={{ lineHeight: "30px" }}>
                  <h5 className='fw-bold'>Discover What Your Fellow Investors And Traders Say</h5>
                  <p className='fs-5 mt-3'>BREEFA Forum</p>
                  <div className="d-flex justify-content-center justify-content-md-start gap-3 pt-4">
                    <FontAwesomeIcon icon={faSquareXTwitter} size="2x" />
                    <a
                      href=" https://www.instagram.com/breefacom?igsh=MWk1YjN6aXMyemY4eQ=="
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-dark"
                    >
                      <FontAwesomeIcon icon={faSquareInstagram} size="2x" />
                    </a>
                    <FontAwesomeIcon icon={faLinkedin} size="2x" />
                    <a
                      href="https://www.facebook.com/share/1F9N9DFYg2/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-dark"
                    >
                      <FontAwesomeIcon icon={faSquareFacebook} size="2x" />
                    </a>

                  </div>
                </div>
              </Col>

              {/* Image Column */}
              <Col lg={6} md={12} className="text-center mt-4 mt-lg-0">
                <img src="images/discover.png" alt="" className='img-fluid w-75' />
              </Col>
            </Row>
          </Container>
        </section>
      </main>
    </>
  )
}

export default App
