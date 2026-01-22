import { portfolioData } from "../data/portfolioData";

const About = () => {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-10">About Me</h2>

        <p className="text-gray-300 text-lg leading-relaxed">
          {portfolioData.about}
        </p>
      </div>
    </section>
  );
};

export default About;
