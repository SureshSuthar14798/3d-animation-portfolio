'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import ProjectCard from '@/components/cards/project-card'

const projects = [
  {
    title: 'AI Dashboard Platform',
    description: 'A comprehensive AI-powered analytics dashboard with real-time data visualization, machine learning predictions, and automated reporting features.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    tags: ['Next.js', 'TypeScript', 'AI/ML', 'Tailwind'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce solution with seamless checkout, inventory management, and customer analytics built for scale.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    title: 'Web3 NFT Marketplace',
    description: 'Decentralized NFT marketplace with wallet integration, smart contract interactions, and gasless transactions.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop',
    tags: ['Solidity', 'Ethers.js', 'IPFS', 'React'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    title: 'Real-time Collaboration Tool',
    description: 'A collaborative workspace with real-time editing, video conferencing, and project management capabilities.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
    tags: ['Next.js', 'WebSocket', 'Redis', 'WebRTC'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    title: 'Health & Fitness App',
    description: 'Mobile-first fitness tracking application with workout plans, nutrition logging, and progress analytics.',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=600&fit=crop',
    tags: ['React Native', 'GraphQL', 'MongoDB'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
  {
    title: 'DevOps Automation Suite',
    description: 'Comprehensive CI/CD pipeline management with automated testing, deployment, and monitoring dashboards.',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=600&fit=crop',
    tags: ['Docker', 'Kubernetes', 'GitHub Actions'],
    github: 'https://github.com',
    demo: 'https://demo.com',
  },
]

export default function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm mb-4 block">03. Projects</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
            Featured work
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A selection of projects that showcase my skills and passion for building exceptional digital experiences.
          </p>
        </motion.div>

        <div 
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          style={{ perspective: '1000px' }}
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              {...project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
