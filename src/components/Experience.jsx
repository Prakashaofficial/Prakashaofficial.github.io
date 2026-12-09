import React, { useEffect } from 'react';
import './Experience.css';
import { FaLaptopCode, FaBriefcase, FaCalendarAlt, FaDatabase } from "react-icons/fa";

const Experience = () => {

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        const revealElements = document.querySelectorAll('.experience-item, .reveal-text');
        revealElements.forEach(el => observer.observe(el));

        return () => revealElements.forEach(el => observer.unobserve(el));
    }, []);

    const applyGlow = (e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
    };

    return (
        <div className="experience-area tmp-section-gap" id="experience">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="section-head text-center mb-5">
                            <span className="subtitle text-primary text-uppercase fw-bold mb-2 d-block reveal-text">My Journey</span>
                            <h2 className="title text-white split-collab reveal-text" style={{ transitionDelay: '0.1s' }}>My Experience</h2>
                        </div>
                    </div>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <div className="experience-timeline">

                            {/* Experience Item 1: Sardonyx Technologies */}
                            <div
                                className="experience-item text-start"
                                style={{ transitionDelay: '0.2s', opacity: 1, transform: 'none' }}
                                onMouseMove={applyGlow}
                            >
                                <div className="card-content">
                                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-4">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="exp-icon-box">
                                                <FaBriefcase />
                                            </div>
                                            <div>
                                                <h4 className="exp-company">Sardonyx Technologies Pvt. Ltd.</h4>
                                                <span className="exp-role"><FaLaptopCode className="me-2" /> Software Testing Engineer | Full-Stack Development</span>
                                            </div>
                                        </div>
                                        <span className="exp-date"><FaCalendarAlt className="me-2" /> Jul 2023 – Dec 2026</span>
                                    </div>

                                    <p className="exp-description">
                                        Designed and executed manual test cases for web applications and APIs. Developed and maintained automated tests using Selenium WebDriver with Java and Playwright for functional and regression testing. Performed API testing with Postman, tracked defects in JIRA, and ran web application security scans with Burp Suite.
                                    </p>

                                    <p className="exp-description">
                                        Worked on full-stack development during the final 6 months, using Claude AI to assist with frontend and backend implementation, debugging and testing.
                                    </p>

                                    {/* Tech Stack Tags */}
                                    <div className="exp-tags">
                                        <span className="exp-tag">Manual Testing</span>
                                        <span className="exp-tag">Selenium</span>
                                        <span className="exp-tag">Java</span>
                                        <span className="exp-tag">Playwright</span>
                                        <span className="exp-tag">Postman</span>
                                        <span className="exp-tag">JIRA</span>
                                        <span className="exp-tag">Burp Suite</span>
                                        <span className="exp-tag">Claude AI</span>
                                    </div>
                                </div>
                            </div>

                            {/* Experience Item 2: Mytri Technology Solutions */}
                            <div
                                className="experience-item text-start"
                                style={{ transitionDelay: '0.4s', opacity: 1, transform: 'none' }}
                                onMouseMove={applyGlow}
                            >
                                <div className="card-content">
                                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-4">
                                        <div className="d-flex align-items-center gap-3">
                                            <div className="exp-icon-box">
                                                <FaDatabase />
                                            </div>
                                            <div>
                                                <h4 className="exp-company">Mytri Technology Solutions</h4>
                                                <span className="exp-role">Data Processing Associate</span>
                                            </div>
                                        </div>
                                        <span className="exp-date"><FaCalendarAlt className="me-2" /> 2019 – 2022</span>
                                    </div>

                                    <p className="exp-description">
                                        Processed client data accurately and within required timelines, following operational guidelines. Collaborated with team members to improve data quality and reporting processes.
                                    </p>

                                    {/* Tech Stack Tags */}
                                    <div className="exp-tags">
                                        <span className="exp-tag">Data Processing</span>
                                        <span className="exp-tag">Data Quality</span>
                                        <span className="exp-tag">Reporting</span>
                                        <span className="exp-tag">Team Collaboration</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Experience;
