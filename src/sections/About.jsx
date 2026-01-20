import { portfolioData } from "../data/portfolioData";

const About = () => {
  const { description, education } = portfolioData.about;

  return (
    <section
      id="about"
      className="min-h-screen bg-black text-white px-6 py-20"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>

        <p className="text-gray-300 leading-relaxed mb-10">
          {description}
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="border border-white/10 rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-4">Education</h3>
            <ul className="text-gray-400 space-y-2">
              <li><strong>College:</strong> {education.college}</li>
              <li><strong>Branch:</strong> {education.branch}</li>
              <li><strong>CGPA:</strong> {education.cgpa}</li>
              <li><strong>Expected Year:</strong> {education.expectedYear}</li>
              <li>
                <strong>Coursework:</strong>{" "}
                {education.coursework.join(", ")}
              </li>
            </ul>
          </div>

          <div className="border border-white/10 rounded-xl p-6">
            <h3 className="font-semibold text-lg mb-4">Location</h3>
            <p className="text-gray-400">
              Hyderabad, Telangana
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
