
import React, { useState, useMemo } from 'react';
import type { Project } from '../types';

const initialProjects: Project[] = [
  { id: 1, title: '《星辰远征》游戏开发', description: '一款科幻题材的开放世界RPG游戏，拥有宏大的世界观和深度剧情。', imageUrl: 'https://picsum.photos/500/350?random=10', category: '游戏' },
  { id: 2, title: '动画短片《梦境之鳞》', description: '一部探索内心世界的奇幻风格3D动画短片，荣获多个国际奖项。', imageUrl: 'https://picsum.photos/500/350?random=11', category: '动画' },
  { id: 3, title: 'VR博物馆导览', description: '为国家历史博物馆开发的沉浸式VR体验，让历史触手可及。', imageUrl: 'https://picsum.photos/500/350?random=12', category: 'VR' },
  { id: 4, title: '金融App UI/UX重构', description: '为领先的金融科技公司重新设计其移动应用，提升用户体验和转化率。', imageUrl: 'https://picsum.photos/500/350?random=13', category: '设计' },
  { id: 5, title: '《遗迹守护者》角色设计', description: '为一款动作冒险游戏设计的全套角色概念艺术和3D模型。', imageUrl: 'https://picsum.photos/500/350?random=14', category: '游戏' },
  { id: 6, title: '汽车广告视觉特效', description: '为新款电动汽车广告制作的未来感视觉特效，突出其科技感。', imageUrl: 'https://picsum.photos/500/350?random=15', category: '动画' },
  { id: 7, title: 'AR互动营销活动', description: '通过AR技术让品牌吉祥物“活”起来，与用户进行有趣的互动。', imageUrl: 'https://picsum.photos/500/350?random=16', category: 'VR' },
  { id: 8, title: '电商平台界面设计', description: '为一家时尚电商平台提供全新的、以移动为先的界面设计方案。', imageUrl: 'https://picsum.photos/500/350?random=17', category: '设计' },
];

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('全部');
  
  const categories = ['全部', '游戏', '动画', 'VR', '设计'];
  
  const filteredProjects = useMemo(() => {
    if (filter === '全部') return initialProjects;
    return initialProjects.filter(p => p.category === filter);
  }, [filter]);

  return (
    <section id="portfolio" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">我们的作品集</h2>
          <div className="w-24 h-1 bg-indigo-500 mx-auto mt-4"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">每一个项目都是我们热情与专业的结晶。</p>
        </div>

        <div className="flex justify-center mb-8 space-x-2 md:space-x-4">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-all duration-300 ${
                filter === category
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-indigo-500 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProjects.map(project => (
            <div key={project.id} className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer">
              <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex flex-col justify-end p-6">
                <div className="transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-300 text-sm">{project.description}</p>
                  <span className="inline-block mt-3 bg-indigo-500/80 text-white text-xs font-bold px-2 py-1 rounded-full">{project.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
