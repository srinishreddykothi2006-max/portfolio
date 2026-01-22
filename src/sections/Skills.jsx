import {
  FaCode,
  FaGlobe,
  FaDatabase,
  FaBrain,
} from "react-icons/fa";

const SkillSection = ({ icon, title, skills, iconColor }) => {
  return (
    <div className="glow bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="text-3xl" style={{ color: iconColor }}>{icon}</div>
        <h3 className="text-2xl font-semibold tracking-wide">{title}</h3>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-4">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-5 py-2.5 text-sm md:text-base rounded-full border border-white/20 bg-black/60 hover:bg-white hover:text-black transition-all duration-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="min-h-screen px-6 py-28">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-6 tracking-tight">
          Skills
        </h2>

        <p className="text-gray-400 text-center text-lg mb-20 max-w-2xl mx-auto">
          A strong foundation in programming, web development, and problem solving,
          built through continuous learning and practice.
        </p>

        {/* Skill Cards */}
        <div className="grid lg:grid-cols-2 gap-10">
          <SkillSection
            icon={<FaCode />}
            title="Programming Languages"
            skills={["C", "C++", "Java (OOPS)", "Python", "SQL"]}
            iconColor="#FF6B6B"
          />

          <SkillSection
            icon={<FaGlobe />}
            title="Web Development"
            skills={[
              "HTML",
              "CSS",
              "JavaScript",
              "React.js",
              "Tailwind CSS",
            ]}
            iconColor="#4ECDC4"
          />

          <SkillSection
            icon={<FaDatabase />}
            title="Databases"
            skills={["MySQL"]}
            iconColor="#FFD93D"
          />

          <SkillSection
            icon={<FaBrain />}
            title="Domains"
            skills={[
              "Full Stack Development",
              "Data Science",
              "Competitive Programming",
            ]}
            iconColor="#A78BFA"
          />
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/30 to-transparent my-28"></div>
      </div>
    </section>
  );
};

export default Skills;
