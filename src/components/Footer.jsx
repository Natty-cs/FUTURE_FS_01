import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-gray-200 dark:border-white/10 bg-white dark:bg-black transition-colors duration-300">
      <div className="container-custom text-center">
        <p className="text-gray-500 dark:text-gray-500 text-sm">
          Built with <Heart size={14} className="inline text-red-500" /> using React & Tailwind CSS
        </p>
        <p className="text-gray-400 dark:text-gray-600 text-xs mt-2">
          © {currentYear} Natnael Gebrehiwet Abebe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}