import React from 'react'
import { HeroSection } from '@/components/sections/HeroSection'
import { HeroRibbonTransition } from '@/components/motion/HeroRibbonTransition'
import { AboutPreview } from '@/components/sections/AboutPreview'
import { SectorsShowcase } from '@/components/sections/SectorsShowcase'
import { FeaturedProducts } from '@/components/sections/FeaturedProducts'
import { QualityBanner } from '@/components/sections/QualityBanner'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HeroRibbonTransition />
      <AboutPreview />
      <SectorsShowcase />
      <FeaturedProducts />
      <QualityBanner />
    </>
  )
}
