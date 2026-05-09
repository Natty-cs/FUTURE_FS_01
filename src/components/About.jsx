import { Code, GraduationCap, Award, Target } from 'lucide-react';

export default function About() {
  const stats = [
    { number: "4+", label: "Projects Completed", icon: <Code size={24} /> },
    { number: "3rd", label: "Year Student", icon: <GraduationCap size={24} /> },
    { number: "2", label: "Certifications", icon: <Award size={24} /> },
    { number: "Data", label: "Science Focus", icon: <Target size={24} /> },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-gradient-to-b dark:from-black dark:to-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              I am a <span className="font-semibold">Computer Science student</span> with a strong 
              interest in software engineering, data science, and analytics.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              I focus on building practical applications that solve real-world problems through structured 
              data management and system design.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              I have practical experience across the full stack — from building responsive frontends and backend APIs to managing databases and using version control. My skill set covers both web technologies and core programming languages, with a growing focus on data tools and frameworks.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Beyond technology, I have hands-on experience in <span className="font-semibold">social media marketing and digital marketing</span> — understanding how to grow an online presence, engage audiences, and connect technical solutions with real business impact.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Currently, I am focused on improving my <span className="font-semibold">data analytics and data science</span> skills, 
              while actively seeking internship opportunities to apply my knowledge.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300">
                <div className="text-blue-600 dark:text-blue-400 mb-3 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.number}</div>
                <div className="text-gray-600 dark:text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
