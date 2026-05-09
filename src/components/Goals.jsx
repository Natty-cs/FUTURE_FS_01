import { Target, TrendingUp, Database, BarChart3, Brain } from 'lucide-react';

export default function Goals() {
  const goals = [
    {
      icon: <Database size={28} />,
      title: "Master Data Analytics",
      description: "Become proficient in SQL, Python, Pandas, and data visualization tools"
    },
    {
      icon: <BarChart3 size={28} />,
      title: "Data Science Certification",
      description: "Complete professional certifications in Data Science and Machine Learning"
    },
    {
      icon: <Brain size={28} />,
      title: "Machine Learning",
      description: "Build and deploy ML models for real-world business problems"
    },
    {
      icon: <TrendingUp size={28} />,
      title: "Data-Driven Career",
      description: "Secure a Data Analyst or Data Scientist role at a tech company"
    }
  ];

  return (
    <section id="goals" className="py-24 bg-gray-50 dark:bg-black transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Future Goals</span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Transitioning from Software Development to Data Science and Analytics
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {goals.map((goal, idx) => (
            <div key={idx} className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-blue-600 dark:text-blue-400 mb-4 flex justify-center">
                {goal.icon}
              </div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">{goal.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{goal.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}