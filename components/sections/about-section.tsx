'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Palette, Rocket, Sparkles } from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable, and well-documented code is my passion.',
  },
  {
    icon: Palette,
    title: 'Design Focused',
    description: 'Creating pixel-perfect interfaces with attention to every detail.',
  },
  {
    icon: Rocket,
    title: 'Performance',
    description: 'Building blazing-fast applications optimized for the best user experience.',
  },
  {
    icon: Sparkles,
    title: 'Innovation',
    description: 'Exploring cutting-edge technologies to create unique digital experiences.',
  },
]

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm mb-4 block">01. About Me</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
            Get to know me
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass rounded-2xl p-8 neon-border">
              <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                I&apos;m a passionate full-stack developer with over 5 years of experience 
                creating digital products that make an impact. I specialize in building 
                modern web applications using React, Next.js, and TypeScript.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                My journey in tech started when I built my first website at 15. Since then, 
                I&apos;ve worked with startups and established companies, helping them bring 
                their visions to life through code.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                When I&apos;m not coding, you&apos;ll find me exploring new technologies, 
                contributing to open-source projects, or sharing knowledge through 
                technical writing and mentorship.
              </p>
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="glass glass-hover rounded-xl p-6 group cursor-default"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-foreground font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
