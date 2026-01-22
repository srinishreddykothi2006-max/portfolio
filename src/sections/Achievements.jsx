import { portfolioData } from "../data/portfolioData";

const platformsConfig = {
  leetcode: {
    symbol: "💻",
    color: "#FFA500",
  },
  codechef: {
    symbol: "👨‍🍳",
    color: "#8B4513",
  },
  codeforces: {
    symbol: "⚔️",
    color: "#1F1C8F",
  },
};

const Achievements = () => {
  const { platforms, highlights, ratings } =
    portfolioData.achievements;

  return (
    <section
      id="achievements"
      className="min-h-screen bg-black text-white px-6 py-20"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-20 tracking-tight">Achievements</h2>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {Object.entries(platforms).map(([key, value]) => {
            const config = platformsConfig[key];
            const platformName = key.charAt(0).toUpperCase() + key.slice(1);
            
            return (
              <div
                key={key}
                className="border border-white/10 rounded-xl p-6"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{config.symbol}</span>
                  <h3 className="font-semibold">{platformName}</h3>
                </div>
                <p className="text-gray-400 mb-2">{value}</p>
                <p className="text-gray-500 text-sm">
                  Rating: {ratings[key]}
                </p>
              </div>
            );
          })}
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
