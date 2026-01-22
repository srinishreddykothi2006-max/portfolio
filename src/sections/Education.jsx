import { motion } from "framer-motion";

const Education = () => {
  const educationData = [
    {
      symbol: "🎓",
      title: "Bachelor of Technology – Computer Science (Data Science)",
      institution: "Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering and Technology (VNRVJIET)",
      duration: "Expected 2028",
      metric: "CGPA: 9.125"
    },
    {
      symbol: "📚",
      title: "Intermediate",
      institution: "SR Junior(SR) College",
      duration: "2022 – 2024",
      metric: "Percentage: 97.2%"
    },
    {
      symbol: "✏️",
      title: "Secondary School (Class X)",
      institution: "Sacred Heart Academy",
      duration: "2021 – 2022",
      metric: "GPA: 10"
    }
  ];

  return (
    <section id="education" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center mb-20"
        >
          Education
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 transition-all flex flex-col"
            >
              <div className="text-5xl mb-4">{edu.symbol}</div>
              <h3 className="text-xl font-semibold mb-2">
                {edu.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4 flex-grow">
                {edu.institution}
              </p>
              <div className="flex flex-col gap-2 text-sm text-gray-500 border-t border-white/10 pt-4">
                <span>{edu.duration}</span>
                <span>{edu.metric}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
