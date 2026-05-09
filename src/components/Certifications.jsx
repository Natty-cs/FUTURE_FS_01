import { Award, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      name: "Introduction to HTML",
      provider: "Simplilearn",
      verifyUrl: "https://simpli-web.app.link/e/SjDGaEQGn2b",
      date: "2026"
    },
    {
      name: "Introduction to Data Analytics",
      provider: "Simplilearn",
      verifyUrl: "https://simpli-web.app.link/e/RBCjujyGn2b",
      date: "2026"
    }
  ];

  return (
    <section id="certifications" className="py-20">
      <div className="container-custom">
        <h2 className="section-title">Certifications</h2>
        
        <div className="max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, idx) => (
              <div key={idx} className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-6 flex items-start gap-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <Award className="text-blue-600 dark:text-blue-400 flex-shrink-0" size={32} />
                <div>
                  <h3 className="font-semibold text-lg mb-1">{cert.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{cert.provider} • {cert.date}</p>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 text-sm hover:underline inline-flex items-center gap-1"
                  >
                    Verify Certificate <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 dark:text-gray-400 mt-6 text-sm">
            These certifications helped strengthen my foundational understanding and support my practical learning through hands-on projects.
          </p>
        </div>
      </div>
    </section>
  );
}