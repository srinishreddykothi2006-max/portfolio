import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolioData";

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold text-center mb-20 tracking-tight"
        >
          Projects
        </motion.h2>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {portfolioData.projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-3xl bg-white/5 border border-white/10
              hover:bg-white/10 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(255,255,255,0.08)]
              transition-all duration-300"
            >
              {/* Title */}
              <h3 className="text-2xl font-semibold mb-4">
                {p.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-6 leading-relaxed">
                {p.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-3 mb-6">
                {p.tech?.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-1.5 rounded-full bg-black/60 border border-white/20
                    text-sm text-gray-300 group-hover:text-white transition"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Project Link (SAFE) */}
              {p.link ? (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm text-gray-300 underline hover:text-white transition"
                >
                  View Project →
                </a>
              ) : (
                <span className="text-sm text-gray-500">
                  Private / In Progress
                </span>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
