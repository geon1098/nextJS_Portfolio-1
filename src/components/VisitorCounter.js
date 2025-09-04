'use client';
import { useEffect, useState } from 'react';

const VisitorCounter = () => {
  const [visitorCount, setVisitorCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 로컬 스토리지에서 방문자 수 가져오기
    const storedCount = localStorage.getItem('visitorCount');
    let count = storedCount ? parseInt(storedCount) : 0;
    
    // 새로운 방문자인지 확인 (세션 스토리지 사용)
    const hasVisited = sessionStorage.getItem('hasVisited');
    if (!hasVisited) {
      count += 1;
      localStorage.setItem('visitorCount', count.toString());
      sessionStorage.setItem('hasVisited', 'true');
    }
    
    setVisitorCount(count);
    setIsLoading(false);
  }, []);

  // 숫자를 천 단위로 포맷팅하는 함수
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  if (isLoading) {
    return (
      <div className="fixed bottom-4 left-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-3 z-40">
        <div className="animate-pulse flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
          <div className="w-16 h-4 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-3 z-40">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span className="text-sm text-gray-600 dark:text-gray-300">
          방문자: <span className="font-semibold text-gray-900 dark:text-white">{formatNumber(visitorCount)}</span>
        </span>
      </div>
    </div>
  );
};

export default VisitorCounter;
