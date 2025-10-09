import React from 'react';
import { Link } from 'react-router-dom';

const TermsOfService = () => {
    return (
        <div className="terms-of-service">
            <div className="container">
                <div className="header">
                    <h1>Terms of Service</h1>
                    <p>Last updated: {new Date().toLocaleDateString()}</p>
                </div>

                <div className="content">
                    <section>
                        <h2>1. Acceptance of Terms</h2>
                        <p>
                            By accessing and using this healthcare management system, you accept and agree to be 
                            bound by the terms and provision of this agreement.
                        </p>
                    </section>

                    <section>
                        <h2>2. Use License</h2>
                        <p>
                            Permission is granted to temporarily use this healthcare system for personal, 
                            non-commercial transitory viewing only. This is the grant of a license, not a 
                            transfer of title, and under this license you may not:
                        </p>
                        <ul>
                            <li>Modify or copy the materials</li>
                            <li>Use the materials for any commercial purpose or for any public display</li>
                            <li>Attempt to reverse engineer any software contained on the website</li>
                            <li>Remove any copyright or other proprietary notations from the materials</li>
                        </ul>
                    </section>

                    <section>
                        <h2>3. Medical Disclaimer</h2>
                        <p>
                            The information on this website is not intended to replace professional medical advice, 
                            diagnosis, or treatment. Always seek the advice of your physician or other qualified 
                            health provider with any questions you may have regarding a medical condition.
                        </p>
                    </section>

                    <section>
                        <h2>4. User Responsibilities</h2>
                        <p>As a user of this system, you agree to:</p>
                        <ul>
                            <li>Provide accurate and complete information</li>
                            <li>Keep your login credentials secure</li>
                            <li>Use the system only for lawful purposes</li>
                            <li>Respect the privacy of other users</li>
                            <li>Not attempt to gain unauthorized access to the system</li>
                        </ul>
                    </section>

                    <section>
                        <h2>5. Appointment Booking</h2>
                        <p>
                            Appointment bookings are subject to availability and confirmation. We reserve the right 
                            to cancel or reschedule appointments due to unforeseen circumstances. You will be 
                            notified of any changes as soon as possible.
                        </p>
                    </section>

                    <section>
                        <h2>6. Limitation of Liability</h2>
                        <p>
                            In no event shall the healthcare management system or its suppliers be liable for any 
                            damages arising out of the use or inability to use the materials on this website.
                        </p>
                    </section>

                    <section>
                        <h2>7. Privacy</h2>
                        <p>
                            Your privacy is important to us. Please review our Privacy Policy, which also governs 
                            your use of the system, to understand our practices.
                        </p>
                    </section>

                    <section>
                        <h2>8. Changes to Terms</h2>
                        <p>
                            We reserve the right to modify these terms at any time. We will notify users of any 
                            material changes by posting the new terms on this page.
                        </p>
                    </section>

                    <section>
                        <h2>9. Contact Information</h2>
                        <p>
                            If you have any questions about these Terms of Service, please contact us at:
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

export default TermsOfService;
