
import React from 'react';

const Hero: React.FC = () => {
  const scrollToAbout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center text-center text-white bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')" }}>
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative z-10 p-6">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 animate-fade-in-down drop-shadow-lg">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
            重塑现实
          </span>
          <span className="block md:inline"> 触碰未来</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto animate-fade-in-up drop-shadow-md">
          腾龙娱乐 - 我们用尖端技术与无限创意，为您打造前所未有的沉浸式数字体验。
        </p>
        <a 
          href="#about"
          onClick={scrollToAbout}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
        >
          探索更多
        </a>
      </div>
    </section>
  );
};

export default Hero;
