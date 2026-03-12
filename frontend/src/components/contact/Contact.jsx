import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedin, FaGithub, FaPhone } from "react-icons/fa";
import "./Contact.css";
import { sendContactMessage } from "../../services/contactService";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      return "Name is required";
    }

    if (!formData.email.trim()) {
      return "Email is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return "Enter a valid email address";
    }

    if (!formData.message.trim()) {
      return "Message is required";
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({ type: "", message: "" });

    const validationError = validateForm();
    if (validationError) {
      setStatus({
        type: "error",
        message: validationError,
      });
      return;
    }

    try {
      setLoading(true);

      const result = await sendContactMessage(formData);

      setStatus({
        type: "success",
        message: result.message || "Message sent successfully",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </motion.h2>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Let's Connect</h3>
            <p>
              Have a project, opportunity, or question? Send me a message.
            </p>

            <div className="contact-details">
              <a href="mailto:mkishore0846@gmail.com" className="contact-item">
                <FaEnvelope />
                <span className="contact-link-text">mkishore0846@gmail.com</span>
              </a>

              <a href="tel:+919344834407" className="contact-item">
                <FaPhone />
                <span>+91 9344834407</span>
              </a>

              <a
                href="https://www.linkedin.com/in/kishore-m-851805330/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <FaLinkedin />
                <span>LinkedIn Profile</span>
              </a>

              <a
                href="https://github.com/Kishorem6002"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <FaGithub />
                <span>GitHub Profile</span>
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="contact-form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="contact-form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="contact-form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? "Sending..." : "Send Message"}
            </button>

            {status.message && (
              <p
                className={
                  status.type === "success"
                    ? "contact-status success"
                    : "contact-status error"
                }
              >
                {status.message}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;