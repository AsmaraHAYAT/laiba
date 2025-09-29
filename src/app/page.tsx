'use client'
import Image from 'next/image'

const Home = () => {
  return (
    <div>
      <h1>Welcome to Tech Innovations</h1>
      <p>
        Stay ahead with the latest breakthroughs in technology, AI,
        sustainable gadgets, and digital transformation trends.
      </p>
      <Image
        src="/tech.jpg"
        alt="Tech Innovations hero"
        width={800}
        height={400}
        className="page-image"
      />
    </div>
  )
}

export default Home
