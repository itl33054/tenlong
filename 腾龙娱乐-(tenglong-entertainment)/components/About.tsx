
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">关于 <span className="text-indigo-400">腾龙娱乐</span></h2>
          <div className="w-24 h-1 bg-indigo-500 mx-auto mt-4"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">我们是梦想家、创造者和技术专家，致力于推动数字娱乐的边界。</p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/800/600?random=1" 
              alt="腾龙娱乐团队合作 - 游戏开发与创意设计" 
              className="rounded-lg shadow-2xl w-full h-auto object-cover"
            />
          </div>
          <div className="md:w-1/2 text-lg text-gray-300 space-y-4">
            <p>
              <strong className="text-indigo-400">腾龙娱乐</strong> 成立于对创新的热情和对卓越的追求之上。我们的核心使命是通过融合艺术与科技，创造能够引起共鸣并留下深刻印象的互动体验。
            </p>
            <p>
              从激动人心的 <strong className="text-white">游戏开发</strong> 到震撼人心的 <strong className="text-white">动画制作</strong>，再到前沿的 <strong className="text-white">虚拟现实 (VR)</strong> 应用，我们的团队将每一个项目都视为一次打造杰作的机会。
            </p>
            <p>
              我们相信，最佳的数字产品不仅功能强大，更应触动人心。这正是我们努力的方向——将每一个像素都注入情感与故事。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
