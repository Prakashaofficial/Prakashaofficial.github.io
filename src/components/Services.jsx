import React, { useEffect } from 'react';
import './Services.css';
import { FaClipboardList, FaRobot, FaShieldAlt, FaCheck } from "react-icons/fa";

const Services = () => {

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        const revealElements = document.querySelectorAll('.service-card');
        revealElements.forEach(el => observer.observe(el));

        return () => revealElements.forEach(el => observer.unobserve(el));
    }, []);

    return (
        <div className="services-area tmp-section-gap" id="services">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="section-head text-center mb-5">
                            <span className="subtitle text-primary text-uppercase fw-bold mb-2 d-block reveal-text">What I Do</span>
                            <h2 className="title text-white split-collab reveal-text" style={{ transitionDelay: '0.1s' }}>My Services</h2>
                        </div>
                    </div>
                </div>

                <div className="row g-4 justify-content-center">
                    {/* Service Card 1: Manual Testing */}
                    <div className="col-lg-4 col-md-6">
                        <div
                            className="service-card reveal-text"
                            style={{ transitionDelay: '0.2s' }}
                            onMouseMove={(e) => {
                                const card = e.currentTarget;
                                const rect = card.getBoundingClientRect();
                                const x = e.clientX - rect.left;
                                const y = e.clientY - rect.top;
                                card.style.setProperty('--x', `${x}px`);
                                card.style.setProperty('--y', `${y}px`);
                            }}
                        >
                            <div className="card-content">
                                <div className="service-icon">
                                    <FaClipboardList />
                                </div>
                                <h4 className="service-title">Manual Testing</h4>
                                <p className="service-description">
                                    Designing and executing manual test cases for web applications and APIs, with clear defect reports that help the team fix issues fast.
                                </p>
                                <ul className="service-list">
                                    <li><FaCheck /> Test Case Design</li>
                                    <li><FaCheck /> Functional Testing</li>
                                    <li><FaCheck /> Regression Testing</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Service Card 2: Automation Testing */}
                    <div className="col-lg-4 col-md-6">
                        <div
                            className="service-card reveal-text"
                            style={{ transitionDelay: '0.4s' }}
                            onMouseMove={(e) => {
                                const card = e.currentTarget;
                                const rect = card.getBoundingClientRect();
                                const x = e.clientX - rect.left;
                                const y = e.clientY - rect.top;
                                card.style.setProperty('--x', `${x}px`);
                                card.style.setProperty('--y', `${y}px`);
                            }}
                        >
                            <div className="card-content">
                                <div className="service-icon">
                                    <FaRobot />
                                </div>
                                <h4 className="service-title">Automation Testing</h4>
                                <p className="service-description">
                                    Building and maintaining automated test suites with Selenium WebDriver in Java and Playwright, to run regression checks faster.
                                </p>
                                <ul className="service-list">
                                    <li><FaCheck /> Selenium WebDriver + Java</li>
                                    <li><FaCheck /> Playwright</li>
                                    <li><FaCheck /> Test Maintenance</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Service Card 3: API & Security Testing */}
                    <div className="col-lg-4 col-md-6">
                        <div
                            className="service-card reveal-text"
                            style={{ transitionDelay: '0.6s' }}
                            onMouseMove={(e) => {
                                const card = e.currentTarget;
                                const rect = card.getBoundingClientRect();
                                const x = e.clientX - rect.left;
                                const y = e.clientY - rect.top;
                                card.style.setProperty('--x', `${x}px`);
                                card.style.setProperty('--y', `${y}px`);
                            }}
                        >
                            <div className="card-content">
                                <div className="service-icon">
                                    <FaShieldAlt />
                                </div>
                                <h4 className="service-title">API &amp; Security Testing</h4>
                                <p className="service-description">
                                    Validating API responses with Postman and running web application security scans with Burp Suite to find vulnerabilities early.
                                </p>
                                <ul className="service-list">
                                    <li><FaCheck /> Postman API Testing</li>
                                    <li><FaCheck /> Burp Suite Scans</li>
                                    <li><FaCheck /> Defect Tracking in JIRA</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Services;
