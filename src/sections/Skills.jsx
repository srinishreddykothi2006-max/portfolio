import { portfolioData } from "../data/portfolioData";

const SkillBar = ({ name, level }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-gray-300">{name}</span>
        <span className="text-gray-400">{level}%</span>
      </div>
      <div className="w-full bg-white/10 rounded-full h-2">
        <div
          className="bg-white h-2 rounded-full"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );
};

const Skills = () => {
  const { programming, web, domains } = portfolioData.skills;

  return (
    <section
      id="skills"
      className="min-h-screen bg-black text-white px-6 py-20"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Skills</h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-xl font-semibold mb-6">
              Programming Languages
            </h3>
            {programming.map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
              />
            ))}
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">
              Web Development
            </h3>
            {web.map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
              />
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-xl font-semibold mb-4">Domains</h3>
          <div className="flex flex-wrap gap-3">
            {domains.map((domain) => (
              <span
                key={domain}
                className="px-4 py-2 border border-white/20 rounded-full text-gray-300"
              >
                {domain}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
