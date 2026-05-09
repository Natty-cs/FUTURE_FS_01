import { Quote } from 'lucide-react';

export default function Insights() {
  return (
    <section id="insights" className="py-24 bg-white dark:bg-gradient-to-b dark:from-gray-900 dark:to-black transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Insights</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-base max-w-xl mx-auto">
            The mindset and principles that guide how I work and grow
          </p>
        </div>

        {/* Big Quote — Full Width */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-500/20 rounded-2xl p-8 mb-8 text-center">
          <Quote size={32} className="text-blue-500 mb-4 mx-auto" />
          <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-snug">
            Hard choices create an easy life.{' '}
            <span className="font-black">Easy choices create a hard life.</span>
          </p>
        </div>

        {/* Bottom — Images + Cards */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* LEFT — Two Images side by side */}
          <div className="grid grid-cols-2 gap-3">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-lg opacity-20"></div>
              <img
                src="/images/no risk no story.jpg"
                alt="No Risk No Story"
                className="relative w-full object-cover rounded-2xl shadow-xl aspect-square"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-lg opacity-20"></div>
              <img
                src="/images/Success Is Built Step by Step.jpg"
                alt="Success Is Built Step by Step"
                className="relative w-full object-cover rounded-2xl shadow-xl aspect-square"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>

          {/* RIGHT — Two Cards */}
          <div className="flex flex-col gap-4">
            <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5 flex-1">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">🔥Think Long Term</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                You can do two things — think long-term and do what's valuable for your future, or satisfy short-term pleasures and ignore what's ahead. 
                Short sacrifices are necessary for a better future.
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-5 flex-1">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">🔥 Self-Discipline</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed italic mb-3">
                "We must all suffer from one of two pains: the pain of discipline or the pain of regret." — Jim Rohn
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-2">
                Self-discipline means doing what's good for your future even when it's hard today. Always ask yourself: 
                <span className="font-medium"> Will I regret not doing this?</span> If yes — do it, no matter how hard it is.
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Discipline means doing anything that needs to be done. If it means working hard, you work harder. If it means working smarter, you work smarter. 
                <span className="font-medium"> Never avoid doing the things you want to do just because they're hard.</span>
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
