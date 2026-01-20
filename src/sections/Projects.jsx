import { portfolioData } from "../data/portfolioData";

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section
      id="projects"
      className="min-h-screen bg-black text-white px-6 py-20"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="border border-white/10 rounded-xl p-6 hover:border-white/30 transition"
            >
              <h3 className="text-xl font-semibold mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm border border-white/20 rounded-full text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-5 py-2 border border-white rounded-lg hover:bg-white hover:text-black transition"
                >
                  View Project
                </a>
              ) : (
                <span className="text-gray-500 text-sm">
                  Private / Academic Project
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
