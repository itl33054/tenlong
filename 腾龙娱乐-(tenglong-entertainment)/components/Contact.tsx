
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">联系我们</h2>
          <div className="w-24 h-1 bg-indigo-500 mx-auto mt-4"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">我们期待与您合作，共同创造下一个杰作。请随时与我们联系。</p>
        </div>
        <div className="max-w-4xl mx-auto bg-gray-800 rounded-lg shadow-xl p-8 md:p-12">
          <form>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 font-medium mb-2">姓名</label>
                <input type="text" id="name" name="name" className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" placeholder="您的姓名" />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-300 font-medium mb-2">电子邮箱</label>
                <input type="email" id="email" name="email" className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" placeholder="您的邮箱地址" />
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-gray-300 font-medium mb-2">您的消息</label>
              <textarea id="message" name="message" rows={5} className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition" placeholder="请告诉我们您的项目需求或想法..."></textarea>
            </div>
            <div className="text-center">
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-10 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg">
                发送消息
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
