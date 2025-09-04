import TechnologyStack from '../../components/TechnologyStack';
import ProjectFeatures from '../../components/ProjectFeatures';

export default function Projects() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            프로젝트
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
            구인/구직 광고 부동산 플랫폼
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="https://github.com/geon1098/xtra-0.1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
              </svg>
              GitHub 방문하기
            </a>
          </div>
        </header>
        
        <main className="max-w-4xl mx-auto">
          <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
              프로젝트 소개
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
              사용자 중심의 간편하고 직관적인 구인구직 플랫폼을 개발했습니다. 
              기존 사이트들의 복잡한 절차와 정보를 줄이고, 실용적인 사용자 경험(UX)에 집중했습니다.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              알바몬, 상가114, 분양라인을 벤치마킹하여 이력서를 구인 상세페이지에서 바로 보낼 수 있고, 
              지역 기반 정보 조회와 시각적으로 보기 쉬운 공고형 카드 디자인을 적용했습니다.
            </p>
          </section>
          
          <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
              기술 스택
            </h2>
            <TechnologyStack />
          </section>
          
          <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
              주요 기능
            </h2>
            <ProjectFeatures />
          </section>
        </main>
      </div>
    </div>
  );
}
