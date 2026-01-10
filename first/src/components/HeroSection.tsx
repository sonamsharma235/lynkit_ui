import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import hardwareVideo from "@/assets/hardware-video.mp4";
import logisticsVideo from "@/assets/logistics-video.mp4";
import visibilityVideo from "@/assets/visibility-video.mp4";

const slides = [
  {
    title: "Orchestrating\nEfficiency.",
    subtitle: "Digitally transforming the supply chain with IoT, Blockchain, AI, ML and AR",
    video: hardwareVideo,
  },
  {
    title: "Smart\nLogistics.",
    subtitle: "End-to-end visibility and control over your entire supply chain network",
    video: logisticsVideo,
  },
  {
    title: "Future\nReady.",
    subtitle: "Pioneering innovation with cutting-edge technology solutions",
    video: visibilityVideo,
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.video
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover grayscale"
            src={slides[currentSlide].video}
          />
        </AnimatePresence>
        {/* Overlay */}
        <div className="absolute inset-0 video-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-32">
        <div className="max-w-4xl">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Orange underline accent */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 60 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="h-1 bg-primary mb-6"
            />
            
            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-primary leading-[1.1] whitespace-pre-line italic">
              {slides[currentSlide].title}
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-8 text-lg md:text-xl text-foreground max-w-2xl font-medium"
            >
              {slides[currentSlide].subtitle}
            </motion.p>
          </motion.div>
        </div>

        {/* Carousel Dots */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "bg-primary scale-110"
                  : "bg-foreground/50 hover:bg-foreground/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 right-8 z-10"
      >
        <div className="w-8 h-8 border border-foreground/30 rounded flex items-center justify-center cursor-pointer hover:border-primary transition-colors">
          <span className="text-foreground/50 text-xs">×</span>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
