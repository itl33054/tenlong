
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 py-8">
      <div className="container mx-auto px-6 text-center text-gray-400">
        <h3 className="text-xl font-bold text-white mb-2">腾龙<span className="text-indigo-400">娱乐</span></h3>
        <p className="mb-4">用创意和技术，塑造未来的数字娱乐体验。</p>
        
        <div className="flex justify-center space-x-6 mb-6">
          <a href="#" className="hover:text-indigo-400 transition-colors duration-300" aria-label="Weibo">
            {/* Placeholder for social icon */}
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"></path></svg>
          </a>
          <a href="#" className="hover:text-indigo-400 transition-colors duration-300" aria-label="WeChat">
             {/* Placeholder for social icon */}
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"></path></svg>
          </a>
          <a href="#" className="hover:text-indigo-400 transition-colors duration-300" aria-label="Bilibili">
             {/* Placeholder for social icon */}
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"></path></svg>
          </a>
        </div>
        
        <p className="text-sm">
          &copy; {new Date().getFullYear()} 腾龙娱乐. All Rights Reserved.
        </p>
        <p className="text-xs mt-2">
          关键词: 游戏开发, 动画制作, 互动设计, 数字艺术, 腾龙娱乐
        </p>
      </div>
    </footer>
  );
};

export default Footer;
