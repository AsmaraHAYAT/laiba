'use client'
import Image from 'next/image'

const Contact = () => {
  return (
    <div>
      <h1>Contact Us</h1>
      <p>
        Want to collaborate, contribute, or ask questions?
        Reach out at <strong>hello@techinnovations.com</strong>.
      </p>
      <Image
        src="/contact.jpg"
        alt="Contact Tech Innovations"
        width={800}
        height={400}
        className="page-image"
      />
    </div>
  )
}

export default Contact
