export default function Contact() {
  return (
    <section id="contact">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-container">
        <p style={{ fontSize: '1.1rem', marginBottom: '2rem', color: '#555' }}>
          I&apos;m always open to discussing new projects, opportunities, or collaborations. Feel free to reach out!
        </p>
        <div className="contact-info">
          <div className="contact-item">
            <i className="fas fa-envelope"></i>
            <h3>Email</h3>
            <a href="mailto:shvoyager2k4@gmail.com" target="_blank" rel="noopener noreferrer">shvoyager2k4@gmail.com</a>
          </div>
          <div className="contact-item">
            <i className="fas fa-phone"></i>
            <h3>Phone</h3>
            <a href="tel:+919080387139">+91 9080387139</a>
          </div>
          <div className="contact-item">
            <i className="fab fa-linkedin"></i>
            <h3>LinkedIn</h3>
            <a href="https://linkedin.com/in/sarveshrk/" target="_blank" rel="noopener noreferrer">linkedin.com/in/sarveshrk</a>
          </div>
          <div className="contact-item">
            <i className="fab fa-github"></i>
            <h3>GitHub</h3>
            <a href="https://github.com/Shaesh-Kuiper" target="_blank" rel="noopener noreferrer">github.com/Shaesh-Kuiper</a>
          </div>
        </div>
      </div>
    </section>
  );
}
