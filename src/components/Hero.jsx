import { Github, Mail, Linkedin, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen relative bg-white dark:bg-black transition-colors duration-300">
     
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:hidden"></div>
      
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)] hidden dark:block"></div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px] opacity-20 animate-pulse hidden dark:block"></div>
      <div className="absolute top-1/3 right-0 w-[300px] h-[300px] bg-purple-600 rounded-full blur-[100px] opacity-20 animate-float hidden dark:block"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-200 rounded-full blur-[120px] opacity-30 dark:hidden"></div>
      <div className="absolute top-1/3 right-0 w-[300px] h-[300px] bg-purple-200 rounded-full blur-[100px] opacity-30 dark:hidden"></div>
      
      <div className="relative z-10 container mx-auto px-6 min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            
            <div className="text-center md:text-left">
               <div 
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-500/10 border border-blue-300 dark:border-blue-500/20 mb-6 transition-all duration-1000 ease-out ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'
                }`}
              >
                
                
              </div>
             
              
              <h1 
                className={`text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-4 leading-tight transition-all duration-1000 delay-150 ease-out ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                }`}
              >
                 Hello, I'm Natnael
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent"> Gebrehiwet</span>
              </h1>
              
           
             
              <p 
  className={`text-xl md:text-2xl text-blue-600 dark:text-blue-400 font-medium mb-4 transition-all duration-1000 delay-300 ease-out ${
    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
  }`}
>
  Aspiring Software Engineer | Data Scientist | Data Analyst
            </p>
              
             
             <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8 max-w-lg mx-auto md:mx-0">
  Passionate about building practical software solutions and extracting insights from data. 
  Bridging the gap between software development and data-driven decision making.
</p>
              
             <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-8">
  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-sm">
    💻 Software Development
  </span>

  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm">
    📊 Data Analytics
  </span>

  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-sm">
    🤖 Data Science
  </span>

  <span className="px-3 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400 rounded-full text-sm">
    📘 TypeScript | Next.js
  </span>
  
  <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded-full text-sm">
    🐍 Python | SQL
  </span>
</div>
              
              {/* Buttons */}
              <div 
                className={`flex flex-wrap gap-4 justify-center md:justify-start mb-8 transition-all duration-1000 delay-700 ease-out ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                }`}
              >
                <button 
                  onClick={scrollToProjects} 
                  className="group px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2 cursor-pointer"
                >
                  View My Work 
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                
               <a 
  href="#contact"
  onClick={(e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }}
  className="px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-300 font-semibold cursor-pointer"
>
  Get In Touch
</a>
              </div>
              
              {/* Social Links */}
              <div 
                className={`flex gap-5 justify-center md:justify-start transition-all duration-1000 delay-850 ease-out ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <a 
                  href="https://github.com/Natty-cs" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:hover:text-white transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <Github size={20} />
                </a>
                <a 
                  href="http://www.linkedin.com/in/natnael-gebrehiwet-1b1b86358" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:hover:text-white transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href="mailto:natnaelgebrehiwet120@gmail.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-gray-500 hover:text-gray-900 dark:text-gray-500 dark:hover:text-white transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
            
            {/* Right - Circular Photo */}
            <div className="flex justify-center md:justify-end">
              <div className="relative group" style={{ animation: 'float 8s ease-in-out infinite' }}>
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-xl opacity-0 dark:opacity-70 group-hover:opacity-100 transition duration-500"></div>
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-300 to-purple-300 rounded-full blur-xl opacity-70 dark:opacity-0 group-hover:opacity-100 transition duration-500"></div>
                <img 
                  src="/images/profile.jpg"
                  alt="Natnael Gebrehiwet"
                  className="w-56 h-56 md:w-72 md:h-72 rounded-full object-cover border-4 border-white dark:border-white/10 relative z-10 shadow-2xl"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://ui-avatars.com/api/?name=Natnael+Gebrehiwet&background=2563EB&color=fff&size=288&bold=true';
                  }}
                />
                <div className="absolute -bottom-2 -right-2 bg-green-500 rounded-full p-2 border-2 border-white dark:border-black">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
      

    </section>
  );
}