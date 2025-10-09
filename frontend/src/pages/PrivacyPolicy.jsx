import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
    return (
        <div className="privacy-policy">
            <div className="container">
                <div className="header">
                    <h1>Privacy Policy</h1>
                    <p>Last updated: {new Date().toLocaleDateString()}</p>
                </div>

                <div className="content">
                    <section>
                        <h2>1. Information We Collect</h2>
                        <p>
                            We collect information you provide directly to us, such as when you create an account, 
                            book an appointment, or contact us for support. This may include:
                        </p>
                        <ul>
                            <li>Name and contact information (email, phone number)</li>
                            <li>Date of birth and medical information</li>
                            <li>Appointment preferences and history</li>
                            <li>Any other information you choose to provide</li>
                        </ul>
                    </section>

                    <section>
                        <h2>2. How We Use Your Information</h2>
                        <p>We use the information we collect to:</p>
                        <ul>
                            <li>Provide, maintain, and improve our healthcare services</li>
                            <li>Process appointments and manage your healthcare records</li>
                            <li>Send you important updates about your appointments</li>
                            <li>Respond to your comments, questions, and requests</li>
                            <li>Comply with legal obligations</li>
                        </ul>
                    </section>

                    <section>
                        <h2>3. Information Sharing</h2>
                        <p>
                            We do not sell, trade, or otherwise transfer your personal information to third parties 
                            without your consent, except as described in this policy or as required by law.
                        </p>
                    </section>

                    <section>
                        <h2>4. Data Security</h2>
                        <p>
                            We implement appropriate security measures to protect your personal information against 
                            unauthorized access, alteration, disclosure, or destruction.
                        </p>
                    </section>

                    <section>
                        <h2>5. Your Rights</h2>
                        <p>You have the right to:</p>
                        <ul>
                            <li>Access and update your personal information</li>
                            <li>Request deletion of your personal information</li>
                            <li>Opt-out of certain communications</li>
                            <li>File a complaint with relevant authorities</li>
                        </ul>
                    </section>

                    <section>
                        <h2>6. Contact Us</h2>
                        <p>
                            If you have any questions about this Privacy Policy, please contact us at:
                        </p>
                        <p>
                            Email: <a href="mailto:contact@imraunak.dev">contact@imraunak.dev</a><br />
                            Phone: <a href="tel:+917779072966">+91 7779072966</a>
                        </p>
                    </section>
                </div>

                <div className="footer-actions">
                    <Link to="/" className="btn">Back to Home</Link>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
