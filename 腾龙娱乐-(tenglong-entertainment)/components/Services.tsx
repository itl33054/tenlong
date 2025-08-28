
import React from 'react';
import type { Service } from '../types';
import GameIcon from './icons/GameIcon';
import AnimationIcon from './icons/AnimationIcon';
import VRIcon from './icons/VRIcon';
import DesignIcon from './icons/DesignIcon';

const services: Service[] = [
  {
    icon: GameIcon,
    title: '游戏开发',
    description: '从概念设计到全球发行，我们提供全流程游戏开发服务，涵盖PC、主机和移动平台。打造引人入胜的游戏世界和玩法。'
  },
  {
    icon: AnimationIcon,
    title: '动画与视觉特效',
    description: '我们制作高质量的2D/3D动画、电影级视觉特效(VFX)和动态图形，为您的故事注入生命力，提升视觉冲击力。'
  },
  {
    icon: VRIcon,
    title: 'VR/AR 沉浸式体验',
    description: '探索虚拟与现实的边界。我们设计和开发创新的VR/AR应用，用于培训、营销和娱乐，提供无与伦比的沉浸感。'
  },
  {
    icon: DesignIcon,
    title: '互动与UI/UX设计',
    description: '用户是核心。我们专注于创造直观、美观且高效的用户界面和体验设计，确保您的产品既好用又好看。'
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">核心业务</h2>
          <div className="w-24 h-1 bg-indigo-500 mx-auto mt-4"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">我们提供全面的数字创意解决方案，将您的想法变为现实。</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-800 p-8 rounded-lg shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex justify-center mb-6">
                <div className="bg-indigo-600/20 p-4 rounded-full">
                  <service.icon className="h-12 w-12 text-indigo-400" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
