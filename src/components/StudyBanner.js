'use client';
import { useEffect, useState } from 'react';

const StudyBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showProgress, setShowProgress] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // 스크롤이 20% 이상 되었을 때 배너 표시
      if (scrollTop > windowHeight * 0.1) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const studyItems = [
    {
      name: "Next.js",
      description: "React 기반 풀스택 프레임워크",
      icon: "⚛️",
      color: "bg-blue-500",
      progress: 30
    },
    {
      name: "PostgreSQL",
      description: "강력한 관계형 데이터베이스",
      icon: "🐘",
      color: "bg-indigo-500",
      progress: 50
    },
    {
      name: "Docker",
      description: "컨테이너화 기술",
      icon: "🐳",
      color: "bg-blue-600",
      progress: 50
    },
    {
      name: "Playwright",
      description: "브라우저 자동화 테스트",
      icon: "🎭",
      color: "bg-green-500",
      progress: 40
    },
    {
      name: "바이브 코딩",
      description: "떠오르는 아이디어로 학습",
      icon: "💻",
      color: "bg-purple-500",
      progress: 80
    }
  ];

  return (
    <div 
      className={`fixed right-4 top-1/2 transform -translate-y-1/2 z-50 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
      }`}
    >
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4 w-72">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            현재 공부 중 📚
          </h3>
          <button
            onClick={() => setShowProgress(!showProgress)}
            className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
          >
            {showProgress ? '기본' : '진행률'}
          </button>
        </div>
        
        <div className="space-y-3">
          {studyItems.map((item, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200"
            >
              <div className={`w-8 h-8 rounded-full ${item.color} flex items-center justify-center text-white text-sm font-bold`}>
                {item.icon}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                    {item.name}
                  </h4>
                  {showProgress && (
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {item.progress}%
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-300 mb-2">
                  {item.description}
                </p>
                {showProgress && (
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full ${item.color} transition-all duration-1000`}
                      style={{ width: `${item.progress}%` }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            지속적으로 학습 중입니다! 🚀
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudyBanner;
