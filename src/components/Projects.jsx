import React, { useEffect } from 'react';
import './Projects.css';
import { FaArrowRight, FaShieldAlt, FaDatabase } from "react-icons/fa";

const Projects = () => {

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        const revealElements = document.querySelectorAll('.reveal-text');
        revealElements.forEach(el => observer.observe(el));

        return () => revealElements.forEach(el => observer.unobserve(el));
    }, []);

    const handleMouseMove = (e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
    };

    return (
        <div className="projects-area tmp-section-gap" id="projects">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="section-head text-center mb-5">
                            <span className="subtitle text-primary text-uppercase fw-bold mb-2 d-block reveal-text">My Work</span>
                            <h2 className="title text-white split-collab reveal-text" style={{ transitionDelay: '0.1s' }}>Featured Projects</h2>
                        </div>
                    </div>
                </div>

                <div className="projects-grid">

                    {/* Project 1: SIRA */}
                    <div className="project-card" onMouseMove={handleMouseMove}>
                        <div className="project-content">
                            <div className="project-thumbnail">
                                <div className="project-cover">
                                    <FaShieldAlt className="project-cover__icon" />
                                    <span className="project-cover__label">SIRA · Dubai Government</span>
                                </div>
                            </div>
                            <h3 className="project-title">
                                <span className="project-title-text">SIRA Security System (Government Portal)</span>
                                <FaArrowRight className="project-arrow" />
                            </h3>
                            <p className="project-desc">
                                Security approvals, NOC issuance, licensing, ID cards, payments and compliance reporting for the Security Industry Regulatory Agency, Dubai Government.
                            </p>
                            <div className="project-tags">
                                <span className="project-tag">SSP NOC</span>
                                <span className="project-tag">SSU NOC</span>
                                <span className="project-tag">Security License</span>
                                <span className="project-tag">ID Card</span>
                                <span className="project-tag">HDG</span>
                                <span className="project-tag">Payment Gateway</span>
                                <span className="project-tag">Dynamic Reports</span>
                            </div>
                            <p className="project-role">Role: Software Testing Engineer</p>
                        </div>
                    </div>

                    {/* Project 2: AMAN */}
                    <div className="project-card" onMouseMove={handleMouseMove}>
                        <div className="project-content">
                            <div className="project-thumbnail">
                                <div className="project-cover">
                                    <FaDatabase className="project-cover__icon" />
                                    <span className="project-cover__label">AMAN · Dubai Security Training Centre</span>
                                </div>
                            </div>
                            <h3 className="project-title">
                                <span className="project-title-text">AMAN Security Training Centre System</span>
                                <FaArrowRight className="project-arrow" />
                            </h3>
                            <p className="project-desc">
                                Digitization of security personnel training records from Excel into a centralized database, including data validation, processing and storage.
                            </p>
                            <div className="project-tags">
                                <span className="project-tag">Centralized Database</span>
                                <span className="project-tag">Data Validation</span>
                                <span className="project-tag">Data Processing</span>
                                <span className="project-tag">Data Storage</span>
                            </div>
                            <p className="project-role">Role: Software Testing Engineer</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Projects;
