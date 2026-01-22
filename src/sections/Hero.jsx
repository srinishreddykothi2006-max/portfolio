import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { portfolioData } from "../data/portfolioData";

const Hero = () => {
  const [showDownload, setShowDownload] = useState(false);

  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1 
          className="text-5xl md:text-7xl font-bold tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.span
            animate={{ 
              y: [0, -10, 0],
              color: ['#ffffff', '#a78bfa', '#ffffff']
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {portfolioData.name}
          </motion.span>
        </motion.h1>

        <p className="mt-6 text-xl text-gray-400">
          {portfolioData.role}
        </p>

        <p className="mt-10 max-w-2xl mx-auto text-gray-300">
          {portfolioData.tagline}
        </p>

        {/* Buttons */}
        <div className="mt-14 flex flex-col items-center gap-6">
          <div className="flex flex-col sm:flex-row gap-6">
            <a
              href="#projects"
              className="px-8 py-4 rounded-full border border-white/30 text-white
              hover:bg-white hover:text-black transition-all duration-300"
            >
              View My Work
            </a>

            <button
              onClick={() => setShowDownload((prev) => !prev)}
              className="px-8 py-4 rounded-full border border-white/30 text-white
              hover:bg-white hover:text-black transition-all duration-300"
            >
              View Resume
            </button>
          </div>

          {/* Open & Download Resume Options */}
          <AnimatePresence>
            {showDownload && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a
                  href="/Srinish's Resume (1).pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium
                  hover:bg-blue-700 transition-all"
                >
                  Open Resume
                </a>
                <a
                  href="/Srinish's Resume (1).pdf"
                  download="Srinish_Resume.pdf"
                  onClick={() => setShowDownload(false)}
                  className="px-6 py-3 rounded-lg bg-white text-black font-medium
                  hover:bg-gray-200 transition-all"
                >
                  Download Resume
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
