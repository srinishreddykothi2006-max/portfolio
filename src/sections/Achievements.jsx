import { portfolioData } from "../data/portfolioData";

const Achievements = () => {
  const { platforms, highlights, ratings } =
    portfolioData.achievements;

  return (
    <section
      id="achievements"
      className="min-h-screen bg-black text-white px-6 py-20"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12">Achievements</h2>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="border border-white/10 rounded-xl p-6">
            <h3 className="font-semibold mb-2">LeetCode</h3>
            <p className="text-gray-400">{platforms.leetcode}</p>
            <p className="text-gray-500 text-sm">
              Rating: {ratings.leetcode}
            </p>
          </div>

          <div className="border border-white/10 rounded-xl p-6">
            <h3 className="font-semibold mb-2">CodeChef</h3>
            <p className="text-gray-400">{platforms.codechef}</p>
            <p className="text-gray-500 text-sm">
              Rating: {ratings.codechef}
            </p>
          </div>

          <div className="border border-white/10 rounded-xl p-6">
            <h3 className="font-semibold mb-2">Codeforces</h3>
            <p className="text-gray-400">{platforms.codeforces}</p>
            <p className="text-gray-500 text-sm">
              Rating: {ratings.codeforces}
            </p>
          </div>
        </div>

        <div className="border border-white/10 rounded-xl p-6">
          <h3 className="font-semibold mb-4">
            Special Highlights
          </h3>
          <ul className="list-disc list-inside text-gray-400 space-y-2">
            {highlights.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
