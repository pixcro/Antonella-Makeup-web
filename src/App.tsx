/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import {
  AboutSection,
  CoursesSection,
  MarqueeRibbon,
  ServicesSection,
} from './components/EditorialSections';
import { ContentSection, GallerySection } from './components/ContentAndGallery';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FBEAD6] text-[#2D141A]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <MarqueeRibbon />
          <AboutSection />
          <ServicesSection />
          <CoursesSection />
          <ContentSection />
          <GallerySection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
