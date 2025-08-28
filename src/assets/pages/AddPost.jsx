import React, { useState, useCallback, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Card, Image } from 'react-bootstrap';
import {
  HiOutlineOfficeBuilding,
  HiOutlineTag,
  HiOutlineLocationMarker,
} from 'react-icons/hi'; // Heroicons v1 icons
import { HiOutlinePhoneArrowUpRight, HiOutlineBuildingOffice2 } from 'react-icons/hi2'; // Heroicons v2 icons
import { useDropzone } from 'react-dropzone';
import axios from 'axios';

export default function AddPostPage() {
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

  const [selectedAsset, setSelectedAsset] = useState('');
  const [selectedTradeType, setSelectedTradeType] = useState('');
  const [selectedTradeTypeBtn, setSelectedTradeTypeBtn] = useState(null);
  const [files, setFiles] = useState([]);
  const [coverIndex, setCoverIndex] = useState(null);
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    company_name: '',
    buy_or_sell: '',
    title: '',
    description: '',
    email: '',
    mobile: '',
    landline: '',
  });

  const cityLocationMap = {
    Lahore: [], Karachi: [], Islamabad: [], Rawalpindi: [], Multan: [],
    Faisalabad: [], Peshawar: [], Gujranwala: [], Sialkot: [], Hyderabad: [],
    Quetta: [], Bahawalpur: [], Sargodha: [], Sahiwal: [], Abbottabad: [],
    Murree: [], WahCantt: [], Mardan: [], Mansehra: [], Jhelum: [],
    AhmedpurEast: [], Arifwala: [], Attock: [], Bannu: [], Batkhela: [],
    Bhakkar: [], Burewala: [], Chakwal: [], Charsadda: [], Chiniot: [],
    Dadu: [], Daska: [], DeraGhaziKhan: [], DeraIsmailKhan: [], Gawadar: [],
    Gujrat: [], Hafizabad: [], Haripur: [], Jacobabad: [], Jaranwala: [],
    Jhang: [], Kamoke: [], Kasur: [], Khairpur: [], Khanewal: [],
    Khanpur: [], Khushab: [], Kohat: [], KotAddu: [], Kotli: [],
    Layyah: [], Lodhran: [], MandiBahauddin: [], MianChannu: [], Mianwali: [],
    MirpurAJK: [], MirpurKhas: [], Muzaffargarh: [], MuzaffarabadAJK: [],
    NankanaSahib: [], Narowal: [], Nawabshah: [], Okara: [], Pakpattan: [],
    RahimYarKhan: [], Sadiqabad: [], Sheikhupura: [], Shikarpur: [], Sukkur: [],
    Swabi: [], Swat: [], TandoAdam: [], TandoAllahyar: [], Taxila: [],
    TobaTekSingh: [], Vehari: [],
  };

  const handleTradeTypeSelect = (type) => setSelectedTradeTypeBtn(type);

  const onDrop = useCallback((acceptedFiles) => {
    const mapped = acceptedFiles.map(file =>
      Object.assign(file, { preview: URL.createObjectURL(file) })
    );
    setFiles(curr => [...curr, ...mapped]);
    if (coverIndex === null && mapped.length) setCoverIndex(0);
  }, [coverIndex]);

  const { getRootProps, getInputProps } = useDropzone({ accept: { 'image/*': [] }, onDrop });

  useEffect(() => {
    return () => files.forEach(f => URL.revokeObjectURL(f.preview));
  }, [files]);

  useEffect(() => {
    if (!selectedCity || locationInput.length < 3) {
      setLocationSuggestions([]);
      return;
    }

    const fetchLocations = async () => {
      setLoading(true);
      try {
        const query = `${locationInput}, ${selectedCity}, Pakistan`;
        const url = `https://corsproxy.io/?https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}&limit=5&addressdetails=1&countrycodes=pk`;

        const res = await fetch(url);
        const data = await res.json();
        const suggestions = data.map((loc) => loc.display_name);
        setLocationSuggestions(suggestions);
      } catch (err) {
        console.error("Error fetching location suggestions:", err);
        setLocationSuggestions([]);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(fetchLocations, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [locationInput, selectedCity]);

  useEffect(() => {
    setSelectedLocation('');
    setLocationInput('');
    setLocationSuggestions([]);
  }, [selectedCity]);

  const handleLocationSelect = (loc) => {
    setLocationInput(loc);
    setLocationSuggestions([]);
    setSelectedLocation(loc);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const postData = new FormData();
      postData.append("purpose", selectedTradeTypeBtn);
      postData.append("asset_type", selectedAsset);
      postData.append("trade_type", selectedTradeType);
      postData.append("city", selectedCity);
      postData.append("location", locationInput);
      postData.append("company_name", formData.company_name);
      postData.append("buy_or_sell", formData.buy_or_sell);
      postData.append("title", formData.title);
      postData.append("description", formData.description);
      postData.append("email", formData.email);
      postData.append("mobile", formData.mobile);
      postData.append("landline", formData.landline);
      files.forEach(file => postData.append("images[]", file));

      const response = await axios.post("https://api.breefa.com/api/add-post", postData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Post submitted successfully!");
      console.log("Success:", response.data);
    } catch (error) {
      console.error("Error submitting post:", error.response?.data || error.message);
      alert("Failed to submit post.");
    }
  };

  const thumbs = files.map((file, idx) => (
    <Col xs={6} md={3} lg={2} key={idx} className="mb-3">
      <div
        className={`border rounded ${coverIndex === idx ? 'border-success' : 'border-secondary'}`}
        onDoubleClick={() => setCoverIndex(idx)}
        style={{ cursor: 'pointer', position: 'relative', borderWidth: coverIndex === idx ? '3px' : '1px' }}
        title="Double click to set as cover"
      >
        <Image src={file.preview} thumbnail style={{ width: '100%', height: 'auto', objectFit: 'cover' }} />
        {coverIndex === idx && (
          <div style={{
            position: 'absolute', top: 4, left: 4,
            background: 'rgba(40,167,69,0.85)', color: '#fff',
            padding: '2px 8px', fontSize: 12, fontWeight: 600,
            borderRadius: 4, userSelect: 'none'
          }}>Cover</div>
        )}
      </div>
    </Col>
  ));


  return (
    <>
      <section className="py-5 text-center">
        <Container>
          <h1 className="fw-bold" style={{ fontSize: '40px' }}>Post Your Trade Opportunity</h1>
          <p className="fs-5 text-muted mt-3">Connect with top agencies and global investors. List your trade and get noticed.</p>
        </Container>
      </section>

      <section className="pb-5" style={{ backgroundColor: '#f8f9fa' }}>
        <Container>
          <Card className="shadow-sm border-0 p-4">
            <Form onSubmit={handleSubmit}>
              {/* Purpose Buttons */}
              <Row className="mb-4">
                <Form.Group as={Col} md={12}>
                  <Form.Label><strong>Purpose</strong></Form.Label>
                  <div className="d-flex gap-3">
                    {['Sell', 'Purchase'].map((type) => (
                      <Button
                        key={type}
                        type="button"
                        variant={selectedTradeTypeBtn === type ? 'success' : 'outline-secondary'}
                        onClick={() => handleTradeTypeSelect(type)}
                        className="fw-semibold"
                        style={{ minWidth: 100 }}
                      >
                        {type}
                      </Button>
                    ))}
                  </div>
                </Form.Group>
              </Row>

              {/* Asset Type & Trade Type */}
              <Row className="mb-4">
                <Form.Group as={Col} md={6} className="p-3 rounded bg-light border">
                  <Form.Label className="fw-semibold d-flex align-items-center gap-2">
                    <HiOutlineTag className="text-success" /> Asset Type
                  </Form.Label>
                  <Form.Select
                    className="shadow-none"
                    value={selectedAsset}
                    onChange={(e) => {
                      setSelectedAsset(e.target.value);
                      setSelectedTradeType('');
                    }}
                  >
                    <option value="">Select Asset Type</option>
                    {Object.keys(assetsData).map((category, index) => (
                      <option key={index} value={category}>{category}</option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group as={Col} md={6} className="p-3 rounded bg-light border">
                  <Form.Label className="fw-semibold d-flex align-items-center gap-2">
                    <HiOutlineTag className="text-success" /> Trade Type
                  </Form.Label>
                  <Form.Select
                    className="shadow-none"
                    value={selectedTradeType}
                    onChange={(e) => setSelectedTradeType(e.target.value)}
                    disabled={!selectedAsset}
                  >
                    <option value="">Select Trade Type</option>
                    {selectedAsset &&
                      assetsData[selectedAsset].map((item, i) => (
                        <option key={i} value={item}>{item}</option>
                      ))}
                  </Form.Select>
                </Form.Group>
              </Row>

              {/* City & Location */}
              <Row className="mb-4">
                <Col md={6} className="mb-3">
                  <Form.Group className="p-3 rounded bg-light border">
                    <Form.Label className="fw-semibold d-flex align-items-center gap-2">
                      <HiOutlineLocationMarker className="text-success" /> City
                    </Form.Label>
                    <Form.Select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="shadow-none"
                    >
                      <option value="">Select City</option>
                      {Object.keys(cityLocationMap).map((city) => (
                        <option key={city} value={city}>
                          {city.replace(/([A-Z])/g, " $1").trim()}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col md={6} className="mb-3 position-relative">
                  <Form.Group className="p-3 rounded bg-light border">
                    <Form.Label className="fw-semibold d-flex align-items-center gap-2">
                      <HiOutlineLocationMarker className="text-success" /> Location
                    </Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Type location here"
                      value={locationInput}
                      onChange={(e) => setLocationInput(e.target.value)}
                      autoComplete="off"
                      className="shadow-none"
                    />
                    {loading && <div className="position-absolute mt-1">Loading...</div>}
                    {locationSuggestions.length > 0 && (
                      <ul className="list-group position-absolute w-100" style={{ zIndex: 1000, maxHeight: "200px", overflowY: "auto" }}>
                        {locationSuggestions.map((loc, i) => (
                          <li
                            key={i}
                            className="list-group-item list-group-item-action"
                            style={{ cursor: "pointer" }}
                            onClick={() => handleLocationSelect(loc)}
                          >
                            {loc}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Form.Group>
                </Col>
              </Row>

              {/* Company Name & Buy or Sell */}
              <Row className="mb-4">
                <Form.Group as={Col} md={6} className="p-3 rounded bg-light border">
                  <Form.Label className="fw-semibold d-flex align-items-center gap-2">
                    <HiOutlineOfficeBuilding className="text-success" /> Company Name
                  </Form.Label>
                  <Form.Control
                    name="company_name"
                    value={formData.company_name}
                    onChange={handleChange}
                    placeholder="Enter Company"
                    className="shadow-none"
                  />
                </Form.Group>

                <Form.Group as={Col} md={6} className="p-3 rounded bg-light border">
                  <Form.Label className="fw-semibold d-flex align-items-center gap-2">
                    <HiOutlineBuildingOffice2 className="text-success" /> Buy or Sell
                  </Form.Label>
                  <Form.Select
                    name="buy_or_sell"
                    value={formData.buy_or_sell}
                    onChange={handleChange}
                    className="shadow-none"
                  >
                    <option value="">Select Option</option>
                    <option>Buy</option>
                    <option>Sell</option>
                  </Form.Select>
                </Form.Group>
              </Row>

              {/* Title */}
              <Row className="mb-4">
                <Form.Group as={Col} md={12} className="p-3 rounded bg-light border">
                  <Form.Label className="fw-semibold d-flex align-items-center gap-2">
                    <HiOutlineTag className="text-success" /> Title
                  </Form.Label>
                  <Form.Control
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter Title"
                    className="shadow-none"
                  />
                </Form.Group>
              </Row>

              {/* Description */}
              <Form.Group className="mb-4 p-3 rounded bg-light border">
                <Form.Label className="fw-semibold d-flex align-items-center gap-2">
                  <HiOutlineTag className="text-success" /> Description
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={5}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your asset"
                  className="shadow-none"
                />
              </Form.Group>

              {/* Image Upload */}
              <div className="mb-5">
                <h5 className="fw-bold border-bottom pb-2 mb-4">Upload Asset Images</h5>
                <Card body className="bg-white">
                  <Row className="align-items-center">
                    <Col md="auto" className="d-flex flex-column gap-3 mb-3">
                      <Button
                        style={{ background: '#3B7F84', border: "2px solid #3B7F84" }}
                        onClick={() => document.getElementById('hiddenFileInput').click()}
                      >
                        Upload Images
                      </Button>
                      <Button
                        style={{ background: '#3B7F84', border: "2px solid #3B7F84" }}
                        onClick={() => alert('Image Bank coming soon!')}
                      >
                        Image Bank
                      </Button>
                      <input
                        {...getInputProps()}
                        id="hiddenFileInput"
                        hidden
                      />
                    </Col>
                    <Col>
                      {files.length > 0 && (
                        <Row className="g-2">
                          {files.map((file, idx) => (
                            <Col xs={6} md={3} lg={2} key={idx}>
                              <div
                                className={`position-relative border rounded ${coverIndex === idx ? 'border-success' : 'border-secondary'}`}
                                onDoubleClick={() => setCoverIndex(idx)}
                                style={{ cursor: 'pointer', borderWidth: coverIndex === idx ? '3px' : '1px' }}
                              >
                                <Image
                                  src={file.preview}
                                  thumbnail
                                  style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                                />
                                {coverIndex === idx && (
                                  <div style={{
                                    position: 'absolute',
                                    top: 4,
                                    left: 4,
                                    background: 'rgba(40,167,69,0.85)',
                                    color: '#fff',
                                    padding: '2px 8px',
                                    fontSize: 12,
                                    fontWeight: 600,
                                    borderRadius: 4
                                  }}>
                                    Cover
                                  </div>
                                )}
                                {/* Remove button */}
                                <Button
                                  variant="danger"
                                  size="sm"
                                  style={{
                                    position: 'absolute',
                                    top: 4,
                                    right: 4,
                                    padding: '0px 6px',
                                    lineHeight: 1,
                                    borderRadius: '50%',
                                  }}
                                  onClick={() => {
                                    const updatedFiles = [...files];
                                    updatedFiles.splice(idx, 1);
                                    setFiles(updatedFiles);
                                    if (coverIndex === idx) setCoverIndex(null);
                                  }}
                                >
                                  ×
                                </Button>
                              </div>
                            </Col>
                          ))}
                        </Row>
                      )}
                      <p className="text-muted small mt-3">
                        • Ads with pictures get 5× more visibility<br />
                        • Use high‑quality images with proper lighting<br />
                        • Double‑click to set cover
                      </p>
                    </Col>
                  </Row>
                </Card>
              </div>


              {/* Contact Info */}
              <div className="p-4 rounded" style={{ backgroundColor: '#f3fdf6' }}>
                <div className="d-flex align-items-center mb-4">
                  <div className="me-3">
                    <div style={{
                      backgroundColor: '#d1f0d9',
                      borderRadius: '50%',
                      padding: '10px',
                      display: 'inline-block',
                    }}>
                      <HiOutlinePhoneArrowUpRight className="text-success fs-5" />
                    </div>
                  </div>
                  <div><strong className="d-block">Contact Information</strong></div>
                </div>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="@gmail.com"
                    className="shadow-none"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">Mobile</Form.Label>
                  <div className="d-flex align-items-center gap-2">
                    <div className="d-flex align-items-center border rounded px-2 bg-light">
                      <img src="https://flagcdn.com/w40/pk.png" alt="PK" width="20" height="15" className="me-1" />
                      <span>+92</span>
                    </div>
                    <Form.Control
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="Mobile number"
                      className="shadow-none"
                    />
                    <Button variant="outline-success" size="sm" className="d-flex align-items-center justify-content-center rounded">+</Button>
                  </div>
                </Form.Group>

                <Form.Group>
                  <Form.Label className="fw-semibold">Landline</Form.Label>
                  <div className="d-flex align-items-center gap-2">
                    <div className="d-flex align-items-center border rounded px-2 bg-light">
                      <img src="https://flagcdn.com/w40/pk.png" alt="PK" width="20" height="15" className="me-1" />
                      <span>+92</span>
                    </div>
                    <Form.Control
                      name="landline"
                      value={formData.landline}
                      onChange={handleChange}
                      placeholder="Landline number"
                      className="shadow-none"
                    />
                  </div>
                </Form.Group>
              </div>

              {/* Submit Button */}
              <div className="text-center mt-4">
                <Button type="submit" style={{ background: '#3B7F84', borderRadius: 8, boxShadow: '0 4px 10px rgba(0,0,0,0.1)', border: "2px solid #3B7F84" }}>
                  Submit Post
                </Button>
              </div>
            </Form>
          </Card>
        </Container>
      </section>
    </>
  );
}
