
import React from 'react';

const ChefHatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M19.8 12.7a2.1 2.1 0 0 0-1.2-1.8l-5.1-1.8a2.3 2.3 0 0 1-1-1.4 2.3 2.3 0 0 1-1-1.4 2.1 2.1 0 0 0-1.2-1.8C9.4 4.1 8.2 3.2 7.2 2.4c-2-.5-4 2.2-2 4.2.8 1 1.9 2.1 3.1 3.3a2.1 2.1 0 0 0 1.8 1.2 2.1 2.1 0 0 0 1.8 1.2l5.1 1.8a2.1 2.1 0 0 1 1.4 1 2.1 2.1 0 0 1 1.4 1c.5 2 3.2 4 4.2 2s-.5-2.1-2.4-3.2Z" />
    <path d="M8.2 11.2a2.1 2.1 0 0 0-1.2 1.8c-.2.8-.5 1.6-.9 2.3a2.1 2.1 0 0 1-2.1 1.4c-2 .5-4-2.2-2-4.2.8-1 1.9-2.1 3.1-3.3" />
    <path d="M14 22V12" />
    <path d="M15.5 14.6a2.1 2.1 0 0 0-1.2-1.8l-5-1.8" />
  </svg>
);

const Header: React.FC = () => {
  return (
    <header className="w-full text-center py-6">
      <div className="flex items-center justify-center gap-3 text-white">
        <ChefHatIcon className="w-10 h-10 text-amber-300" />
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-yellow-400">
          Gemini Recipe Generator
        </h1>
      </div>
      <p className="mt-2 text-lg text-gray-300">
        Turn your ingredients into a masterpiece.
      </p>
    </header>
  );
};

export default Header;
