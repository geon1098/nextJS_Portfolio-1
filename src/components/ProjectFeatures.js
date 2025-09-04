const ProjectFeatures = () => {
  const features = [
    {
      title: "구인/구직 게시판",
      description: "Spring Boot + JPA로 CRUD 구현, 검색/필터/페이징 기능, Thymeleaf로 동적 HTML 렌더링, CSS Grid/Flexbox로 반응형 카드 디자인",
      borderColor: "border-blue-500",
      tags: ["Spring Boot", "JPA", "Thymeleaf"]
    },
    {
      title: "이력서 전송 시스템", 
      description: "구인글에서 바로 이력서 전송, 받은/보낸 이력서 관리, 중복 전송 방지, 파일 업로드 및 다운로드 기능",
      borderColor: "border-green-500",
      tags: ["Spring MVC", "File Upload", "Validation"]
    },
    {
      title: "관리자 시스템",
      description: "Spring Security로 인증/인가, 게시글 승인/거절 관리, 사용자 관리, 통계 대시보드 구현", 
      borderColor: "border-purple-500",
      tags: ["Spring Security", "JWT", "Admin Panel"]
    }
  ];

  const getTagColor = (index) => {
    const colors = [
      "bg-blue-100 text-blue-800",
      "bg-green-100 text-green-800", 
      "bg-purple-100 text-purple-800"
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="space-y-6">
      {features.map((feature, index) => (
        <div key={index} className={`border-l-4 ${feature.borderColor} pl-6`}>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
            {feature.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-3">
            {feature.description}
          </p>
          <div className="flex gap-2 flex-wrap">
            {feature.tags.map((tag, tagIndex) => (
              <span 
                key={tagIndex} 
                className={`${getTagColor(tagIndex)} px-2 py-1 rounded text-sm`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectFeatures;
