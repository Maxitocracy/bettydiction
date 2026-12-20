
import { useState } from 'react'

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    setIsSubmitting(true)
    setStatus('')

    try {
      const response = await fetch('https://formspree.io/f/xeakaewq', {
        method: 'POST',
        body: new FormData(event.currentTarget),
        headers: {
          Accept: 'application/json',
        },
      })

      if (response.ok) {
        setStatus('success')
        event.currentTarget.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 md:grid-cols-2">

          {/* Contact Information */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A15B]">
              Get in touch
            </span>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-[#172638] md:text-5xl">
              Let's start a
              <span className="mt-2 block font-serif italic text-[#C5A15B]">
                conversation.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-[#555555]">
              Have questions about our learning resources or services?
              We'd love to hear from you.
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <h3 className="font-semibold text-[#172638]">Email</h3>
                <p className="mt-2 text-sm text-[#555555]">
                  bettydiction@gmail.com
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#172638]">Call</h3>
                <p className="mt-2 text-sm text-[#555555]">
                  <a href="tel:+2348038110031" className="hover:text-[#C5A15B]">
                    +234 803 811 0031
                  </a>
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#172638]">WhatsApp</h3>
                <p className="mt-2 text-sm text-[#555555]">
                  <a
                    href="https://wa.me/2348032320712"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C5A15B]"
                  >
                    +234 803 232 0712
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-xl border border-[#E9E3D8] bg-[#F8F6F0] p-8 md:p-10">
            <h3 className="text-2xl font-semibold text-[#172638]">
              Send us a message
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#555555]">
              Fill in the form below and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-[#172638]">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your full name"
                  className="w-full rounded-md border border-[#E9E3D8] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#C5A15B]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-[#172638]">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email address"
                  className="w-full rounded-md border border-[#E9E3D8] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#C5A15B]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-[#172638]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  required
                  placeholder="How can we help you?"
                  className="w-full resize-none rounded-md border border-[#E9E3D8] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#C5A15B]"
                ></textarea>
              </div>

              {/* Success Message */}
              {status === 'success' && (
                <p role="status" className="rounded-md bg-green-50 p-4 text-sm text-green-700">
                  Your message has been sent successfully. Thank you for contacting us!
                </p>
              )}

              {/* Error Message */}
              {status === 'error' && (
                <p role="alert" className="rounded-md bg-red-50 p-4 text-sm text-red-700">
                  Something went wrong. Please try again.
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-md bg-[#172638] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#C5A15B] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Sending...' : 'Send Message →'}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
