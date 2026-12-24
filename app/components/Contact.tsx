export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <div className="contact-copy">
        <p className="section-kicker">Come stay awhile</p>
        <h2 id="contact-heading">Book your Stay</h2>
        <p>Call, email, or connect with us on Instagram.</p>
        <div className="contact-details">
          <a className="contact-icon-link" href="tel:+919100146789">
            <svg
              className="contact-info-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
            </svg>
            +91 9100146789
          </a>
          <a className="contact-icon-link" href="mailto:ramsnaturenest9@gmail.com">
            <svg
              className="contact-info-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            ramsnaturenest9@gmail.com
          </a>
          <a
            className="contact-social-link"
            href="https://www.instagram.com/ramsnaturenest_farmhouse/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="contact-social-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle className="contact-social-icon-dot" cx="17.5" cy="6.5" r="1" />
            </svg>
            ramsnaturenest_farmhouse
          </a>
        </div>
      </div>
    </section>
  );
}
