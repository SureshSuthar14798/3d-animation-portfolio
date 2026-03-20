'use client'

import dynamic from 'next/dynamic'
import Navbar from '@/components/navigation/navbar'
import HeroSection from '@/components/sections/hero-section'
import AboutSection from '@/components/sections/about-section'
import SkillsSection from '@/components/sections/skills-section'
import ProjectsSection from '@/components/sections/projects-section'
import ExperienceSection from '@/components/sections/experience-section'
import ContactSection from '@/components/sections/contact-section'
import Footer from '@/components/footer'
import CustomCursor from '@/components/custom-cursor'
import LoadingScreen from '@/components/loading-screen'
import SmoothScroll from '@/components/smooth-scroll'

// Dynamically import the 3D scene with no SSR for performance
const Scene3D = dynamic(() => import('@/components/three/scene-3d'), {
  ssr: false,
  loading: () => null,
})

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <SmoothScroll />
      <Scene3D />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
