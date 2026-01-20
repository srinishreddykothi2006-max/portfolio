import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const Hero = () => {
  const { name, role, tagline, location, email } = portfolioData.hero;

  return (
    <section className="h-screen flex items-center justify-center bg-black text-white px-6">
      <div className="text-center max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold"
        >
          {name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-xl text-gray-400"
        >
          {role}
        </motion.p>

        <p className="mt-6 text-gray-300">{tagline}</p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href={`mailto:${email}`}
            className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Contact Me
          </a>

          <a
            href="#projects"
            className="px-6 py-3 border border-white rounded-lg hover:bg-white hover:text-black transition"
          >
            View Projects
          </a>
        </div>

        <p className="mt-6 text-sm text-gray-500">{location}</p>
      </div>
    </section>
  );
};

export default Hero;
