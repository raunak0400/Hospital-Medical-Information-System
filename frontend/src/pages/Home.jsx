
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import { appointmentAPI } from '../services/api';
import SuccessModal from '../components/SuccessModal';
import ContactModal from '../components/ContactModal';
import toast from 'react-hot-toast';

// Appointment Booking Form Component
const AppointmentBookingForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        dateOfBirth: '',
        date: '',
        time: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [appointmentData, setAppointmentData] = useState(null);

    // Validation functions
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePhone = (phone) => {
        const phoneRegex = /^\+?[\d\s-()]{10,}$/;
        return phoneRegex.test(phone);
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!validatePhone(formData.phone)) {
            newErrors.phone = 'Please enter a valid phone number';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.dateOfBirth) {
            newErrors.dateOfBirth = 'Date of birth is required';
        }

        if (!formData.date) {
            newErrors.date = 'Appointment date is required';
        } else {
            // Check if date is in the past
            const selectedDate = new Date(formData.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                newErrors.date = 'Appointment date cannot be in the past';
            }
        }

        if (!formData.time) {
            newErrors.time = 'Appointment time is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            toast.error('Please fill in all required fields correctly');
            return;
        }

        setLoading(true);

        try {
            const response = await appointmentAPI.createAppointment({
                name: formData.name,
                phone: formData.phone,
                email: formData.email,
                dateOfBirth: formData.dateOfBirth,
                date: formData.date,
                time: formData.time
            });

            if (response.data) {
                setAppointmentData(response.data.appointment);
                setShowSuccessModal(true);
                
                // Reset form
                setFormData({
                    name: '',
                    phone: '',
                    email: '',
                    dateOfBirth: '',
                    date: '',
                    time: ''
                });
                
                toast.success('Appointment booked successfully!');
            }
        } catch (error) {
            console.error('Booking error:', error);
            const errorMessage = error.response?.data?.error || 'Failed to book appointment. Please try again.';
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    // Get minimum date (today)
    const getMinDate = () => {
        const today = new Date();
        return today.toISOString().split('T')[0];
    };

    // Get maximum date (3 months from now)
    const getMaxDate = () => {
        const maxDate = new Date();
        maxDate.setMonth(maxDate.getMonth() + 3);
        return maxDate.toISOString().split('T')[0];
    };

    return (
        <>
            <form onSubmit={handleSubmit} className="appointment-form">
                <h3>Book Appointment</h3>
                
                {/* Name */}
                <div className="input-container">
                    <input
                        type="text"
                        name="name"
                        className={`box ${errors.name ? 'error' : ''}`}
                        value={formData.name}
                        onChange={handleInputChange}
                        disabled={loading}
                    />
                    <label className={`placeholder-label ${formData.name ? 'focused' : ''}`}>
                        Enter your name
                    </label>
                </div>
                {errors.name && <span className="error-message">{errors.name}</span>}

                {/* Phone */}
                <div className="input-container">
                    <input
                        type="tel"
                        name="phone"
                        className={`box ${errors.phone ? 'error' : ''}`}
                        value={formData.phone}
                        onChange={handleInputChange}
                        disabled={loading}
                    />
                    <label className={`placeholder-label ${formData.phone ? 'focused' : ''}`}>
                        Enter your number
                    </label>
                </div>
                {errors.phone && <span className="error-message">{errors.phone}</span>}

                {/* Email */}
                <div className="input-container">
                    <input
                        type="email"
                        name="email"
                        className={`box ${errors.email ? 'error' : ''}`}
                        value={formData.email}
                        onChange={handleInputChange}
                        disabled={loading}
                    />
                    <label className={`placeholder-label ${formData.email ? 'focused' : ''}`}>
                        Enter your email
                    </label>
                </div>
                {errors.email && <span className="error-message">{errors.email}</span>}

                {/* Date of Birth */}
                <div className="input-container">
                    <input
                        type="date"
                        name="dateOfBirth"
                        className={`box date-input ${errors.dateOfBirth ? 'error' : ''}`}
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        disabled={loading}
                        max={getMinDate()}
                        placeholder=""
                    />
                    <label className={`placeholder-label ${formData.dateOfBirth ? 'focused' : ''}`}>
                        Enter your date of birth
                    </label>
                </div>
                {errors.dateOfBirth && <span className="error-message">{errors.dateOfBirth}</span>}

                {/* Appointment Date */}
                <div className="input-container">
                    <input
                        type="date"
                        name="date"
                        className={`box date-input ${errors.date ? 'error' : ''}`}
                        value={formData.date}
                        onChange={handleInputChange}
                        disabled={loading}
                        min={getMinDate()}
                        max={getMaxDate()}
                        placeholder=""
                    />
                    <label className={`placeholder-label ${formData.date ? 'focused' : ''}`}>
                        Enter the date to book an appointment
                    </label>
                </div>
                {errors.date && <span className="error-message">{errors.date}</span>}

                {/* Appointment Time */}
                <div className="input-container">
                    <select
                        name="time"
                        className={`box ${errors.time ? 'error' : ''}`}
                        value={formData.time}
                        onChange={handleInputChange}
                        disabled={loading}
                    >
                        <option value="">Select appointment time</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="09:30">09:30 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="10:30">10:30 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="11:30">11:30 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="12:30">12:30 PM</option>
                        <option value="13:00">01:00 PM</option>
                        <option value="13:30">01:30 PM</option>
                        <option value="14:00">02:00 PM</option>
                        <option value="14:30">02:30 PM</option>
                        <option value="15:00">03:00 PM</option>
                        <option value="15:30">03:30 PM</option>
                        <option value="16:00">04:00 PM</option>
                        <option value="16:30">04:30 PM</option>
                        <option value="17:00">05:00 PM</option>
                    </select>
                    <label className={`placeholder-label ${formData.time ? 'focused' : ''}`}>
                        Enter the time to book an appointment
                    </label>
                </div>
                {errors.time && <span className="error-message">{errors.time}</span>}

                {/* Submit Button */}
                <button
                    type="submit"
                    className="btn"
                    disabled={loading}
                >
                    {loading ? 'Booking...' : 'Book Now'}
                </button>
            </form>

            {/* Success Modal */}
            <SuccessModal
                isOpen={showSuccessModal}
                onClose={() => setShowSuccessModal(false)}
                appointmentData={appointmentData}
            />
        </>
    );
};

const Home = () => {
    const [menuActive, setMenuActive] = useState(false);
    const [showContactModal, setShowContactModal] = useState(false);

    // Toggle nav menu on menu button click
    const toggleMenu = () => {
        setMenuActive((prev) => !prev);
    };
    // Close menu on scroll
    useEffect(() => {
        const handleScroll = () => {
            setMenuActive(false);
        };

        window.addEventListener('scroll', handleScroll);

        // Cleanup on unmount
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);
    return (
        <>
            <header className="header">
                <Link to="/" className="logo">
                    <i className="fas fa-heartbeat"></i>LifeLine HMS
                </Link>
                <nav className={`nav ${menuActive ? "active" : ""}`}>
                    <a href="#home">home</a>
                    <a href="#service">service</a>
                    <a href="#aboutus">aboutUs</a>
                    <a href="#doctor">doctor</a>
                    <a href="#bookapp">bookApp</a>
                    <Link to="/login">login/signUp</Link>
                </nav>
                {/* <div className="fas fa-bars" id="menubtn"></div> */}
                <div
                    className="fas fa-bars"
                    id="menubtn"
                    onClick={toggleMenu}
                ></div>
            </header>

            <section className="home" id="home">
                <div className="img">
                    <img
                        src="cartoon3.png"
                        alt="Hospital"

                    />
                </div>
                <div className="container">
                    <h3>stay healthy stay safe</h3>
                   <p>Book your appointment with trusted doctors in just one click.</p>
                    <button 
                        onClick={() => setShowContactModal(true)}
                        className="btn"
                    >
                        contactUs <span className="fas fa-chevron-right"></span>
                    </button>
                </div>
            </section>

            <section className="icons-container">
                {[
                    { count: '140+', label: 'doctors at work' },
                    { count: '1040+', label: 'satisfied patients' },
                    { count: '500+', label: 'bed facility' },
                    { count: '80+', label: 'available hospitals' },
                ].map((item, idx) => (
                    <div className="icons" key={idx}>
                        <i className="fas fa-users"></i>
                        <h3>{item.count}</h3>
                        <p>{item.label}</p>
                    </div>
                ))}
            </section>

           <section className="service" id="service"> 
  <h1 className="heading">
    our <span>services</span>
  </h1>
  <div className="box-container">
    {[
      {
        icon: "fas fa-notes-medical",
        title: "Free Checkups",
        desc: "Comprehensive health checkups to ensure your well-being."
      },
      {
        icon: "fas fa-ambulance",
        title: "24/7 Ambulance",
        desc: "Emergency ambulance services available anytime, anywhere."
      },
      {
        icon: "fas fa-user-md",
        title: "Expert Doctors",
        desc: "Consult with highly qualified and experienced doctors."
      },
      {
        icon: "fas fa-pills",
        title: "Medicines",
        desc: "Pharmacy with a wide range of trusted medicines on-site."
      },
      {
        icon: "fas fa-procedures",
        title: "Bed Facility",
        desc: "Modern and comfortable inpatient facilities available."
      },
      {
        icon: "fas fa-heartbeat",
        title: "Total Care",
        desc: "Personalized healthcare with a patient-first approach."
      }
    ].map((service, idx) => (
      <div className="box" key={idx}>
        <i className={service.icon}></i>
        <h3>{service.title}</h3>
        <p>{service.desc}</p>
        <a href="#" className="btn">
          Learn More <span className="fas fa-chevron-right"></span>
        </a>
      </div>
    ))}
  </div>
</section>


            <section className="about" id="aboutus">
                <h1 className="heading">
                    <span>about</span> us
                </h1>
                <div className="row">
                    <div className="img">
                        <img
                            src="lady_doc.jpg"
                            alt="Hospital"
                        />
                    </div>
                    <div className="content">
                        <h3>we take care of your HEALTHY LIFE</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit...</p>
                        <a href="#" className="btn">
                            learn more <span className="fas fa-chevron-right"></span>
                        </a>
                    </div>
                </div>
            </section>

            {/* <section className="doctor" id="doctor">
                <h1 className="heading">
                    our<span>doctors</span>
                </h1>
                <div className="box-container">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div className="box" key={i}>
                            <div className="img">
                                <img
                                    src="cartoon3.png"
                                    alt="Hospital"

                                />
                            </div>
                            <h3>john deo</h3>
                            <span>expert doctor</span>
                            <div className="share">
                                <a href="#" className="fab fa-facebook"></a>
                                <a href="#" className="fab fa-twitter"></a>
                                <a href="#" className="fab fa-instagram"></a>
                                <a href="#" className="fab fa-linkedin"></a>
                            </div>
                        </div>
                    ))}
                </div>
            </section> */}

            <section className="doctor" id="doctor">
                <h1 className="heading">
                    our<span>doctors</span>
                </h1>
                <div className="box-container">
                    <div className="box">
                        <img src="m_doc3.jpg" alt="" />

                        <h3>jonh deo</h3>
                        <span>Emergency Medicine Specialist</span>
                        <div className="share">
                            <a href="#" className="fab fa-facebook"></a>
                            <a href="#" className="fab fa-twitter"></a>
                            <a href="#" className="fab fa-instagram"></a>
                            <a href="#" className="fab fa-linkedin"></a>
                        </div>
                    </div>

                    <div className="box">
                        <img src="male_doc.jpg" alt="" />
                        <h3>Dr. Noah Greene</h3>
                        <span>Orthopedic Surgeon</span>
                        <div className="share">
                            <a href="#" className="fab fa-facebook"></a>
                            <a href="#" className="fab fa-twitter"></a>
                            <a href="#" className="fab fa-instagram"></a>
                            <a href="#" className="fab fa-linkedin"></a>
                        </div>
                    </div>

                    <div className="box">
                        <img src="f_doc2.jpg" alt="" />
                        <h3>Dr. Maya Ellison</h3>
                        <span>Neurologist</span>
                        <div className="share">
                            <a href="#" className="fab fa-facebook"></a>
                            <a href="#" className="fab fa-twitter"></a>
                            <a href="#" className="fab fa-instagram"></a>
                            <a href="#" className="fab fa-linkedin"></a>
                        </div>
                    </div>

                    <div className="box">
                        <img src="male_DOC (2).jpg" alt="" />
                        <h3>Dr. Raj Mehta</h3>
                        <span>Pediatrician</span>
                        <div className="share">
                            <a href="#" className="fab fa-facebook"></a>
                            <a href="#" className="fab fa-twitter"></a>
                            <a href="#" className="fab fa-instagram"></a>
                            <a href="#" className="fab fa-linkedin"></a>
                        </div>
                    </div>

                    <div className="box">
                        <img src="f_dpc.jpg" alt="" />
                        <h3>Dr. Sophia Bennett</h3>
                        <span>Plastic Surgeon</span>
                        <div className="share">
                            <a href="#" className="fab fa-facebook"></a>
                            <a href="#" className="fab fa-twitter"></a>
                            <a href="#" className="fab fa-instagram"></a>
                            <a href="#" className="fab fa-linkedin"></a>
                        </div>
                    </div>

                    <div className="box">
                        <img src="fav_m_doc.jpg" alt="" />
                        <h3>Dr. Luca Romano </h3>
                        <span>Dermatologist</span>
                        <div className="share">
                            <a href="#" className="fab fa-facebook"></a>
                            <a href="#" className="fab fa-twitter"></a>
                            <a href="#" className="fab fa-instagram"></a>
                            <a href="#" className="fab fa-linkedin"></a>
                        </div>
                    </div>
                </div>
            </section>


            <section className="book" id="bookapp">
                <h1 className="heading">
                    <span>book</span>now
                </h1>
                <div className="row">
                    <div className="img">
                        <img src="random_doc.jpg" alt="" />
                    </div>
                    <AppointmentBookingForm />
                </div>
            </section>

            <section className="footer">

                <div className="box-container">

                    <div className="box">
                        <h3>quick links</h3>
                        <a href="##home"><i className="fas fa-chevron-right"></i>home</a>
                        <a href="#service"><i className="fas fa-chevron-right"></i>service</a>
                        <a href="#aboutus"><i className="fas fa-chevron-right"></i>aboutus</a>
                        <a href="#doctors"><i className="fas fa-chevron-right"></i>doctors</a>
                        <a href="#bookapp"><i className="fas fa-chevron-right"></i>bookapp</a>
                    </div>
                    <div className="box">
                        <h3>our services</h3>
                        <a href="#"><i className="fas fa-chevron-right"></i>dental care</a>
                        <a href="#"><i className="fas fa-chevron-right"></i>massage therapy</a>
                        <a href="#"><i className="fas fa-chevron-right"></i>cardiology</a>
                        <a href="#"><i className="fas fa-chevron-right"></i>diagnosis</a>
                        <a href="#"><i className="fas fa-chevron-right"></i>ambulance service</a>
                    </div>
                    <div className="box">
                        <h3>contact info</h3>
                        <a href="tel:+917779072966"><i className="fas fa-phone"></i>+91 7779072966</a>
                        <a href="mailto:contact@imraunak.dev"><i className="fas fa-envelope"></i>contact@imraunak.dev</a>
                        <a href="#"><i className="fas fa-map-marker-alt"></i>Gujarat, India</a>
                    </div>

                    <div className="box">
                        <h3>follow us</h3>
                        <a href="https://instagram.com/raunak.____.07" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i>instagram</a>
                        <a href="https://github.com/raunak0400" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i>github</a>
                        <a href="https://imraunak.dev" target="_blank" rel="noopener noreferrer"><i className="fas fa-globe"></i>portfolio</a>
                        <a href="https://twitter.com/raunak0400" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i>twitter</a>
                        <a href="https://linkedin.com/in/raunak0400" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i>linkedin</a>
                    </div>
                    <div className="credit">
                        created by <span>Raunak Kumar Jha</span> | all rights reserved |
                        <div className="footer-links">
                            <a href="/privacy-policy">Privacy Policy</a> | 
                            <a href="/terms-of-service">Terms of Service</a>
                        </div>
                    </div>

                </div>

            </section>

            {/* Contact Modal */}
            <ContactModal
                isOpen={showContactModal}
                onClose={() => setShowContactModal(false)}
            />
        </>
    );
};

export default Home;