import { useEffect } from 'react';
import './About.css'; // Import the new CSS
import aboutImage from '../assets/images/prakash.png';
import { FaTasks, FaDatabase } from "react-icons/fa";

// Real tool logos (SVG files stored in src/assets/icons)
import seleniumIcon from '../assets/icons/selenium.svg';
import javaIcon from '../assets/icons/java.svg';
import playwrightIcon from '../assets/icons/playwright.svg';
import postmanIcon from '../assets/icons/postman.svg';
import jiraIcon from '../assets/icons/jira.svg';
import burpSuiteIcon from '../assets/icons/burpsuite.svg';
import postgresqlIcon from '../assets/icons/postgresql.svg';
import oracleIcon from '../assets/icons/oracle.svg';
import claudeIcon from '../assets/icons/claude.svg';

const About = () => {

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

    const logoStyle = { width: '60%', height: '60%', objectFit: 'contain' };

    const skills = [
        { title: 'Manual Testing', icon: <FaTasks size={28} color="#a356f7" /> },
        { title: 'Selenium', icon: <img src={seleniumIcon} alt="Selenium" style={logoStyle} /> },
        { title: 'Java', icon: <img src={javaIcon} alt="Java" style={logoStyle} /> },
        { title: 'Playwright', icon: <img src={playwrightIcon} alt="Playwright" style={logoStyle} /> },
        { title: 'Postman', icon: <img src={postmanIcon} alt="Postman" style={logoStyle} /> },
        { title: 'JIRA', icon: <img src={jiraIcon} alt="JIRA" style={logoStyle} /> },
        { title: 'Burp Suite', icon: <img src={burpSuiteIcon} alt="Burp Suite" style={logoStyle} /> },
        { title: 'PostgreSQL', icon: <img src={postgresqlIcon} alt="PostgreSQL" style={logoStyle} /> },
        { title: 'Oracle', icon: <img src={oracleIcon} alt="Oracle" style={logoStyle} /> },
        { title: 'SQL', icon: <FaDatabase size={28} color="#00758F" /> },
        { title: 'Claude AI', icon: <img src={claudeIcon} alt="Claude AI" style={logoStyle} /> },
    ];

    return (
        <div className="about-area tmp-section-gap" id="about">
            <div className="container">
                <div className="row align-items-center mb-5">
                    <div className="col-lg-6">
                        <div className="about-thumbnails text-center">
                            <div className="about-image-wrapper">
                                <div className="profile-card-image">
                                    <img src={aboutImage} alt="About Prakash A" className="img-fluid rounded-3" style={{ maxHeight: '400px', width: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                                <div className="floating-badge">
                                    <i className="fa-solid fa-vial-circle-check"></i>
                                    <span>QA Engineer</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="about-inner">
                            <div className="section-head text-start mb-4">
                                <span className="subtitle text-primary text-uppercase fw-bold mb-2 d-block reveal-text">About Me</span>
                                <h2 className="title split-collab mb-3 reveal-text" style={{ transitionDelay: '0.2s' }}>
                                    Software Test Engineer <br /> QA Manual &amp; Automation
                                </h2>
                            </div>
                            <p className="description mb-4 reveal-text" style={{ color: '#d0d0d0', opacity: 0.7, transitionDelay: '0.4s' }}>
                                Software Test Engineer with 3 years and 4 months of professional experience, including 6 months of full-stack development using Claude AI. Skilled in manual and automation testing, Selenium WebDriver with Java, Playwright, Postman, JIRA and Burp Suite. Experienced in functional and regression testing, defect tracking and AI-assisted software development.
                            </p>

                            <div className="about-skill-wrapper mb-4 reveal-text" style={{ transitionDelay: '0.6s' }}>
                                <h5 className="fw-bold mb-4 text-white">Tools &amp; Expertise</h5>
                                <div className="tech-marquee-container">
                                    <div className="tech-marquee-track">
                                        {/* Set 1 */}
                                        {skills.map((skill) => (
                                            <div className="tech-item" title={skill.title} key={skill.title}>
                                                {skill.icon}
                                                <span>{skill.title}</span>
                                            </div>
                                        ))}

                                        {/* Set 2 (Duplicate for Infinite Scroll) */}
                                        {skills.map((skill) => (
                                            <div className="tech-item" title={skill.title} key={`dup-${skill.title}`}>
                                                {skill.icon}
                                                <span>{skill.title}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .tmp-section-gap { padding: 80px 0; }
                .text-secondary { color: #abb8c3 !important; }
            `}</style>
        </div>
    );
};

export default About;
