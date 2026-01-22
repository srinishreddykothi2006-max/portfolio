import { portfolioData } from "../data/portfolioData";

const Contact = () => {
  const contact = portfolioData.contact;

  return (
    <section
      id="contact"
      className="min-h-screen bg-black text-white px-6 py-20"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>

        <p className="text-gray-400 mb-10">
          Feel free to reach out for collaboration, projects, or opportunities.
        </p>

        <div className="grid md:grid-cols-2 gap-6 text-left">
          <a
            href={`mailto:${contact.email}`}
            className="border border-white/10 rounded-xl p-4 hover:border-white transition"
          >
            📧 {contact.email}
          </a>

          <a
            href={contact.github}
            target="_blank"
            className="border border-white/10 rounded-xl p-4 hover:border-white transition"
          >
            💻 GitHub
          </a>

          <a
            href={contact.linkedin}
            target="_blank"
            className="border border-white/10 rounded-xl p-4 hover:border-white transition"
          >
            🔗 LinkedIn
          </a>

          <a
            href={contact.leetcode}
            target="_blank"
            className="border border-white/10 rounded-xl p-4 hover:border-white transition"
          >
            🧠 LeetCode
          </a>

          <a
            href={contact.codechef}
            target="_blank"
            className="border border-white/10 rounded-xl p-4 hover:border-white transition"
          >
            🍽️ CodeChef
          </a>

          <a
            href={contact.codeforces}
            target="_blank"
            className="border border-white/10 rounded-xl p-4 hover:border-white transition"
          >
            ⚡ Codeforces
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
