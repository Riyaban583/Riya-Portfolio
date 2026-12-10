import React, { useState } from 'react'
import './Contact.css'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Contact = ({ theme = 'light' }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    const form = event.target
    const formData = new FormData(form)

    formData.append(
      'access_key',
      '4b7d3a8c-1b8b-4b09-86c7-375eecef5431'
    )

    const object = Object.fromEntries(formData)
    const json = JSON.stringify(object)

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: json,
      }).then((r) => r.json())

      if (res.success) {
        toast.success('Message sent successfully!', {
          position: 'top-right',
          autoClose: 3000,
          theme,
        })
        form.reset()
      } else {
        toast.error('Something went wrong. Please try again.', {
          position: 'top-right',
          autoClose: 3000,
          theme,
        })
      }
    } catch {
      toast.error('Network error. Please try again.', {
        position: 'top-right',
        autoClose: 3000,
        theme,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="section-container">
        <div className="contact-card" data-aos="fade-up">
          {/* Sky-Blue Left Panel */}
          <div className="contact-left">
            <span className="contact-kicker">GET IN TOUCH</span>
            <h2>Let&apos;s build something meaningful together.</h2>

            <p className="contact-lead">
              I am currently available for full-stack development opportunities,
              internships, freelance projects, and collaborations. Feel free to
              connect with me anytime.
            </p>

            <div className="contact-details">
              <a
                href="mailto:riyabnsl2004@gmail.com"
                className="contact-detail"
              >
                <span className="contact-icon-box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <div>
                  <span className="contact-detail-label">Email</span>
                  <p>riyabnsl2004@gmail.com</p>
                </div>
              </a>

              <a href="tel:+919587359405" className="contact-detail">
                <span className="contact-icon-box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div>
                  <span className="contact-detail-label">Phone</span>
                  <p>+91 9587359405</p>
                </div>
              </a>

              <a
                href="https://www.google.com/maps?q=Bharatpur,Rajasthan,India"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-detail"
              >
                <span className="contact-icon-box" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <span className="contact-detail-label">Location</span>
                  <p>Bharatpur, Rajasthan, India</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Form Panel */}
          <form onSubmit={onSubmit} className="contact-right">
            <h3>Send a Message</h3>

            <div className="form-field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={isSubmitting}
            >
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              {!isSubmitting && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              )}
            </button>
          </form>
        </div>
      </div>

      <ToastContainer theme={theme} />
    </section>
  )
}

export default Contact
