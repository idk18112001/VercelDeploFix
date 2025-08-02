import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SignUpModal from "@/components/SignUpModal";

export default function Home() {
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
  const [currentOfferingIndex, setCurrentOfferingIndex] = useState(0);
  const offeringsContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: offeringsContainerRef,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  const offerings = [
    {
      title: "Act before it's everywhere",
      description: "LucidQuant analyzes the data points everyone else overlooks. We find correlations in unexpected places and surface patterns before they become market consensus. Get early signals from sources others don't track."
    },
    {
      title: "Go beyond the usual checks",
      description: "While others focus on earnings and price charts, we explore alternative indicators that might tell a different story. Discover unconventional metrics that could reveal new investment angles you hadn't considered."
    },
    {
      title: "Take the boldest risk reason allows",
      description: "Smart risk isn't about gambling—it's about having better information. LucidQuant gives you the conviction to act on opportunities that appear risky to others. Make calculated moves with uncommon insight."
    }
  ];

  // Create transforms for each offering based on scroll progress
  const offering1Y = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [0, -100, -200, -300]);
  const offering2Y = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [0, 0, -100, -200]);
  const offering3Y = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [0, 0, 0, -100]);

  const offering1Opacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 1, 0]);
  const offering2Opacity = useTransform(scrollYProgress, [0.2, 0.4, 0.6, 0.8], [0, 1, 1, 0]);
  const offering3Opacity = useTransform(scrollYProgress, [0.6, 0.8, 1], [0, 1, 1]);

  // Update current index based on scroll progress
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (progress) => {
      if (progress < 0.33) {
        setCurrentOfferingIndex(0);
      } else if (progress < 0.66) {
        setCurrentOfferingIndex(1);
      } else {
        setCurrentOfferingIndex(2);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative">
        {/* Background overlay */}
        <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-teal/20 to-transparent"></div>
        
        <div className="text-center relative z-10 max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl lg:text-9xl font-extralight mb-8 tracking-wider gradient-text"
          >
            Crafted for the
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl lg:text-9xl font-light mb-12 tracking-wider"
          >
            Unconventional
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl font-light text-warm-white/80 mb-16 max-w-3xl mx-auto"
          >
            Discover investment signals that traditional platforms overlook. 
            Alternative indicators reveal market opportunities before they become mainstream knowledge.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link href="/explore">
              <Button
                variant="ghost"
                size="lg"
                className="group text-2xl md:text-3xl font-light tracking-wide hover:text-teal transition-all duration-500 pulse-glow p-0 h-auto"
              >
                <span>Explore</span>
                <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform duration-300" size={32} />
              </Button>
            </Link>
          </motion.div>
        </div>
        
        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 right-20 opacity-20"
          animate={{ y: [-20, 0, -20] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-24 h-24 border border-teal rounded-full"></div>
        </motion.div>
        <motion.div
          className="absolute bottom-32 left-16 opacity-20"
          animate={{ y: [-20, 0, -20] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <div className="w-16 h-16 border border-teal rounded-lg rotate-45"></div>
        </motion.div>
      </section>

      {/* Offerings Section - Layered Scroll Hijacking */}
      <div ref={offeringsContainerRef} className="h-[300vh] relative">
        {/* First Offering */}
        <motion.section 
          style={{ y: offering1Y, opacity: offering1Opacity }}
          className="sticky top-0 min-h-screen flex items-center justify-center px-6 z-30"
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-6xl font-light tracking-wide mb-8">
                {offerings[0].title}
              </h2>
              <p className="text-lg md:text-xl font-light leading-relaxed text-warm-white/80 max-w-3xl mx-auto">
                {offerings[0].description}
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Second Offering */}
        <motion.section 
          style={{ y: offering2Y, opacity: offering2Opacity }}
          className="sticky top-0 min-h-screen flex items-center justify-center px-6 z-20"
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-6xl font-light tracking-wide mb-8">
                {offerings[1].title}
              </h2>
              <p className="text-lg md:text-xl font-light leading-relaxed text-warm-white/80 max-w-3xl mx-auto">
                {offerings[1].description}
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Third Offering */}
        <motion.section 
          style={{ y: offering3Y, opacity: offering3Opacity }}
          className="sticky top-0 min-h-screen flex items-center justify-center px-6 z-10"
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-6xl font-light tracking-wide mb-8">
                {offerings[2].title}
              </h2>
              <p className="text-lg md:text-xl font-light leading-relaxed text-warm-white/80 max-w-3xl mx-auto">
                {offerings[2].description}
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Progress Indicators - Fixed Position */}
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex justify-center space-x-3 z-50">
          {offerings.map((_, i) => (
            <div 
              key={i}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === currentOfferingIndex ? 'bg-teal w-12' : 'bg-teal/20 w-6'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Sign Up Section */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-light mb-12 tracking-wider"
          >
            Start Today
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Button
              variant="ghost"
              size="lg"
              onClick={() => setIsSignUpModalOpen(true)}
              className="group text-2xl md:text-3xl font-light tracking-wide hover:text-teal transition-all duration-500 pulse-glow p-0 h-auto"
            >
              <span>Sign Up</span>
              <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform duration-300" size={32} />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-teal/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-2xl font-light mb-8 tracking-wider">LucidQuant</div>
          <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-12 text-warm-white/60">
            <a href="#" className="hover:text-teal transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-teal transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-teal transition-colors">Contact</a>
          </div>
          <p className="text-warm-white/40 text-sm mt-8">© 2024 LucidQuant. All rights reserved.</p>
        </div>
      </footer>

      <SignUpModal isOpen={isSignUpModalOpen} onClose={() => setIsSignUpModalOpen(false)} />
    </div>
  );
}
