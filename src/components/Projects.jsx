import { Github, Lock, Lightbulb } from 'lucide-react';
import { projects } from '../data/projectsData';

const projectAccents = [
  {
    border: "border-blue-500",
    badge: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
    number: "text-blue-500",
    tech: "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300",
  },
  {
    border: "border-purple-500",
    badge: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
    number: "text-purple-500",
    tech: "bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300",
  },
  {
    border: "border-indigo-500",
    badge: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300",
    number: "text-indigo-500",
    tech: "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300",
  },
  {
    border: "border-cyan-500",
    badge: "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300",
    number: "text-cyan-500",
    tech: "bg-cyan-50 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-300",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-gray-50 dark:bg-black transition-colors duration-300">
      <div className="container-custom">

        {/* Header */}
        <h2 className="section-title">
          Featured <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">Projects</span>
        </h2>
        <p className="section-subtitle">
          Practical applications I've built — each solving a real-world problem through structured system design.
        </p>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => {
            const accent = projectAccents[index % projectAccents.length];
            return (
              <div
                key={project.id}
                className={`group bg-white dark:bg-white/5 border-t-4 ${accent.border} border-x border-b border-gray-200 dark:border-white/10 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
              >
                {/* Project Number + Title */}
                <div className="flex items-start gap-3 mb-3">
                  <span className={`text-3xl font-black ${accent.number} opacity-30 leading-none mt-1`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                    {project.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${accent.tech}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Challenge */}
                <div className="flex items-start gap-2 mb-5">
                  <Lightbulb size={14} className="text-yellow-500 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                {/* Footer — GitHub or Private */}
                <div className="border-t border-gray-100 dark:border-white/10 pt-4">
                  {project.githubLink ? (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 dark:bg-white/10 text-white dark:text-gray-200 text-sm font-medium hover:bg-gray-700 dark:hover:bg-white/20 transition-all duration-300"
                    >
                      <Github size={15} />
                      View Code
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-400 dark:text-gray-500 text-sm font-medium cursor-default">
                      <Lock size={14} />
                      Private Repository
                    </span>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
