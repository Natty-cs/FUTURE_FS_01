import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaPhp, FaJava, FaGitAlt, FaPython } from 'react-icons/fa';
import { SiMysql, SiCplusplus, SiGithub, SiReact, SiTailwindcss, SiNodedotjs, SiMongodb, SiPostgresql, SiTypescript, SiNextdotjs } from 'react-icons/si';
import { Code2, Server, Database, Layers, Package } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Layers size={22} />,
      accent: "border-blue-500",
      iconColor: "text-blue-500",
      badgeBg: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
      skills: [
        { name: "HTML5", Icon: FaHtml5, color: "text-orange-500" },
        { name: "CSS3", Icon: FaCss3Alt, color: "text-blue-500" },
        { name: "JavaScript", Icon: FaJs, color: "text-yellow-500" },
      ]
    },
    {
      title: "Frameworks",
      icon: <Package size={22} />,
      accent: "border-purple-500",
      iconColor: "text-purple-500",
      badgeBg: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
      skills: [
        { name: "React.js", Icon: SiReact, color: "text-cyan-500" },
        { name: "Next.js", Icon: SiNextdotjs, color: "text-gray-900 dark:text-white" },
        { name: "Tailwind CSS", Icon: SiTailwindcss, color: "text-teal-500" },
        { name: "Express.js", Icon: SiNodedotjs, color: "text-gray-600 dark:text-gray-300" },
      ]
    },
    {
      title: "Backend Development",
      icon: <Server size={22} />,
      accent: "border-blue-500",
      iconColor: "text-blue-500",
      badgeBg: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
      skills: [
        { name: "Node.js", Icon: SiNodedotjs, color: "text-green-500" },
        { name: "PHP", Icon: FaPhp, color: "text-purple-500" },
      ]
    },
    {
      title: "Programming Languages",
      icon: <Code2 size={22} />,
      accent: "border-purple-500",
      iconColor: "text-purple-500",
      badgeBg: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
      skills: [
        { name: "TypeScript", Icon: SiTypescript, color: "text-blue-600" },
        { name: "Java", Icon: FaJava, color: "text-red-500" },
        { name: "C++", Icon: SiCplusplus, color: "text-blue-600" },
        { name: "Python", Icon: FaPython, color: "text-yellow-500" },
      ]
    },
    {
      title: "Database & Tools",
      icon: <Database size={22} />,
      accent: "border-blue-400",
      iconColor: "text-blue-400",
      badgeBg: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300",
      skills: [
        { name: "MySQL", Icon: SiMysql, color: "text-blue-500" },
        { name: "MongoDB", Icon: SiMongodb, color: "text-green-600" },
        { name: "SQL", Icon: SiPostgresql, color: "text-blue-400" },
        { name: "Git", Icon: FaGitAlt, color: "text-orange-500" },
        { name: "GitHub", Icon: SiGithub, color: "text-gray-700 dark:text-gray-300" },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-gray-50 dark:bg-black">
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Technical <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-base">
            Technologies and tools I work with
          </p>
        </div>

        {/* First row — 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {skillCategories.slice(0, 3).map((category, idx) => (
            <SkillCard key={idx} category={category} />
          ))}
        </div>

        {/* Second row — 2 cards centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {skillCategories.slice(3).map((category, idx) => (
            <SkillCard key={idx} category={category} />
          ))}
        </div>

      </div>
    </section>
  );
}

function SkillCard({ category }) {
  return (
    <div className={`bg-white dark:bg-white/5 border-t-4 ${category.accent} border-x border-b border-gray-200 dark:border-white/10 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
      
      {/* Card Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className={`${category.iconColor}`}>
          {category.icon}
        </div>
        <h3 className="font-bold text-gray-900 dark:text-white text-lg">
          {category.title}
        </h3>
      </div>

      {/* Skill Badges */}
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill, idx) => (
          <div
            key={idx}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${category.badgeBg}`}
          >
            <skill.Icon className={`${skill.color} text-base`} />
            <span>{skill.name}</span>
          </div>
        ))}
      </div>

    </div>
  );
}
