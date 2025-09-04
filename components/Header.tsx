
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 shadow-lg py-4 px-8">
      <div className="container mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">
          AI 多媒體合成器
        </h1>
        <p className="mt-1 text-gray-400">上傳圖片，透過指令合成新媒體</p>
      </div>
    </header>
  );
};
