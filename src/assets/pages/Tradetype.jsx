import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap'

export default function Tradetype() {
    const tradeTypes = [
        {
            title: "Stocks & ETFs",
            image: "/images/1.jpg",
            what: "Stocks represent ownership in companies, while ETFs are collections of assets traded like stocks.",
            why: "Offer long-term growth, dividend income, and easy diversification.",
            bestFor: "Investors seeking stable growth and diversification."
        },
        {
            title: "Forex",
            image: "/images/2.jpg",
            what: "The global currency exchange market, where traders speculate on price movements of currency pairs.",
            why: "High liquidity, leverage, and 24/5 trading availability.",
            bestFor: "Day traders, scalpers, and macroeconomic strategists."
        },
        {
            title: "Funds",
            image: "/images/3.jpg",
            what: "Professionally managed investment pools like mutual or index funds.",
            why: "Low maintenance, passive growth, and broad market exposure.",
            bestFor: "Long-term planners and passive investors."
        },
        {
            title: "Bonds",
            image: "/images/4.jpg",
            what: "Debt securities issued by governments or corporations offering regular interest.",
            why: "Low-risk, steady income, and capital preservation.",
            bestFor: "Conservative investors and retirees."
        },
        {
            title: "Options",
            image: "/images/6.jpg",
            what: "Contracts that provide the right (not obligation) to buy or sell assets at a specific price.",
            why: "Flexible strategies for income, speculation, or hedging.",
            bestFor: "Traders familiar with advanced strategies."
        },
        {
            title: "Futures",
            image: "/images/7.jpg",
            what: "Contracts obligating the buyer to purchase an asset at a predetermined future date and price.",
            why: "Access to commodities, indices, and more with high leverage.",
            bestFor: "Advanced traders and institutions."
        },
        {
            title: "Crypto",
            image: "/images/3.jpg",
            what: "Digital currencies like Bitcoin and Ethereum traded 24/7.",
            why: "Volatility, decentralization, and technological innovation.",
            bestFor: "Tech-focused and high-risk-tolerant investors."
        },
        {
            title: "CFDs",
            image: "/images/8.jpg",
            what: "Contracts for Difference allow speculation on asset prices without owning them.",
            why: "Leverage, short-selling, and multi-asset access.",
            bestFor: "Short-term and margin traders."
        }
    ];

    return (
        <>
             {/* section 1  */}
            <section className='py-5 bg-light'>
                <Container>
                    <h1 className='text-center fw-bold mb-3 fs-2'>Explore Different Trade Types</h1>
                    <p className='text-center mx-auto fs-5' style={{ maxWidth: '800px' }}>
                        Whether you're a new trader or an experienced investor, understanding different trade types is key to building a successful strategy. Learn about the most popular instruments—from stocks to crypto—and discover which ones align with your goals.
                    </p>
                </Container>
            </section>
             {/* section 2  */}
            <section className='py-5'>
                <Container>
                    <h2 className='text-center fw-bold mb-5 fs-3'>Common Trade Types Explained</h2>
                    <Row className='g-4'>
                        {tradeTypes.map((type, idx) => (
                            <Col key={idx} md={6} lg={4}>
                                <Card className='h-100 shadow-sm border-0'>
                                    <Card.Img
                                        variant='top'
                                        src={type.image}
                                        alt={type.title}
                                        style={{ height: '200px', objectFit: 'cover' }}
                                    />
                                    <Card.Body>
                                        <Card.Title className='fw-bold text-dark mb-3 fs-4'>
                                            {type.title}
                                        </Card.Title>
                                        <p className='mb-2'>
                                            <strong>What It Is:</strong> {type.what}
                                        </p>
                                        <p className='mb-2'>
                                            <strong>Why Trade It:</strong> {type.why}
                                        </p>
                                        <p>
                                            <strong>Best For:</strong> {type.bestFor}
                                        </p>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>
             {/* section 3  */}
            <section className='py-5 bg-light'>
                <Container>
                    <h2 className='text-center fw-bold mb-4 fs-3'>How to Choose the Right Trade Type</h2>
                    <Row className='justify-content-center'>
                        <Col md={10}>
                            <ul className='list-unstyled fs-5'>
                                <li><strong>🎯 Define Your Goals —</strong> Are you investing for the long term or actively trading short-term moves?</li>
                                <li><strong>📉 Know the Risks —</strong> Each trade type comes with its own level of volatility and complexity.</li>
                                <li><strong>🧰 Use Proper Tools —</strong> Make sure your broker supports the instruments and tools you need.</li>
                                <li><strong>📚 Keep Learning —</strong> The market is always evolving; successful traders evolve with it.</li>
                            </ul>
                        </Col>
                    </Row>
                </Container>
            </section>
        </>
    )
}
