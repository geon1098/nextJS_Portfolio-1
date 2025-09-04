import Link from 'next/link';
import StudyBanner from '../components/StudyBanner';
import VisitorCounter from '../components/VisitorCounter';

export default function Home() {
  return (
    <>
      <StudyBanner />
      <VisitorCounter />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-16">
          <header className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              안녕하세요!
            </h1>
            <p className="text-2xl text-gray-600 dark:text-gray-300 mb-6">
              제 이름은 남건우, 개발자죠!
            </p>
            <div className="flex justify-center gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                프로젝트 보기
              </Link>
            </div>
          </header>
          
          <main className="max-w-4xl mx-auto">
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
                소개
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                안녕하세요! 저는 사용자 중심의 웹 애플리케이션을 개발하는 것을 좋아하는 개발자입니다.
                최신 기술 트렌드를 학습하고, 실용적이고 직관적인 사용자 경험을 제공하는 서비스를 만드는 것이 목표입니다.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Spring Boot, React, Next.js 등 다양한 기술 스택을 활용하여 
                풀스택 웹 애플리케이션을 개발하고 있습니다.
              </p>
            </section>
            
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
                주요 기술
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Backend</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                    <li>• Java Spring Boot</li>
                    <li>• Spring Security</li>
                    <li>• JPA / Hibernate</li>
                    <li>• PostgreSQL</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Frontend</h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                    <li>• React / Next.js</li>
                    <li>• JavaScript / TypeScript</li>
                    <li>• Tailwind CSS</li>
                    <li>• HTML5 / CSS3</li>
                  </ul>
                </div>
              </div>
            </section>
            
            <section className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
              <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
                최근 프로젝트
              </h2>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  구인/구직 광고 부동산 플랫폼
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  사용자 중심의 간편하고 직관적인 구인구직 플랫폼을 개발했습니다. 
                  알바몬, 상가114, 분양라인을 벤치마킹하여 이력서를 구인 상세페이지에서 바로 보낼 수 있고, 
                  지역 기반 정보 조회와 시각적으로 보기 쉬운 공고형 카드 디자인을 적용했습니다.
                </p>
                <div className="flex gap-2 mb-4">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Spring Boot</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">JPA</span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-sm">Thymeleaf</span>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  자세히 보기 →
                </Link>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}
