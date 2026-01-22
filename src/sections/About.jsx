import { portfolioData } from "../data/portfolioData";

const About = () => {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-10">About Me</h2>

        <p className="text-gray-300 text-lg leading-relaxed">
          {portfolioData.about}
        </p>

        <div className="mt-12 space-y-6 text-left">
          <div className="border-l-4 border-purple-500 pl-6 py-2">
            <h3 className="text-xl font-semibold text-purple-400 mb-2">Academic Excellence</h3>
            <p className="text-gray-300">Currently pursuing BTech in Computer Science (Data Science) at VNRVJIET with a strong CGPA of 9.125. Consistently maintaining high academic standards while balancing competitive programming and project work.</p>
          </div>
          
          <div className="border-l-4 border-blue-500 pl-6 py-2">
            <h3 className="text-xl font-semibold text-blue-400 mb-2">Problem-Solving Passion</h3>
            <p className="text-gray-300">Dedicated to competitive programming with 150+ problems solved on LeetCode and consistent participation across multiple coding platforms. Ranked in Top 100 coders in 2nd year at my institute.</p>
          </div>
          
          <div className="border-l-4 border-green-500 pl-6 py-2">
            <h3 className="text-xl font-semibold text-green-400 mb-2">Full Stack Development</h3>
            <p className="text-gray-300">Skilled in building end-to-end web applications using MERN stack, with a focus on creating user-centric solutions that solve real-world problems. Strong foundation in both frontend and backend technologies.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
