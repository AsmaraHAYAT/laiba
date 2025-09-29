'use client'
import Image from 'next/image'

const About = () => {
  return (
    <div>
      <h1>About Tech Innovations</h1>
      <p>
        Tech Innovations is a platform built by tech enthusiasts to share
        authentic insights, tutorials, and analysis of emerging technologies.
      </p>
      <Image
        src="/about.jpg"
        alt="About Tech Innovations"
        width={800}
        height={400}
        className="page-image"
      />
    </div>
  )
}

export default About
