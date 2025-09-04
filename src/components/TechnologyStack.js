const TechnologyStack = () => {
  const techStacks = [
    {
      category: "Backend",
      color: "blue",
      technologies: [
        "Java Spring Boot",
        "Spring MVC", 
        "Spring Security",
        "JPA",
        "Validation",
        "Mail"
      ]
    },
    {
      category: "Frontend",
      color: "green", 
      technologies: [
        "HTML5",
        "JavaScript",
        "Kakao API",
        "CSS3",
        "Thymeleaf"
      ]
    },
    {
      category: "Database & Tools",
      color: "purple",
      technologies: [
        "PostgreSQL",
        "Gradle", 
        "Git"
      ]
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: "bg-blue-100 dark:bg-blue-900",
        text: "text-blue-800 dark:text-blue-200",
        itemText: "text-blue-600 dark:text-blue-300"
      },
      green: {
        bg: "bg-green-100 dark:bg-green-900", 
        text: "text-green-800 dark:text-green-200",
        itemText: "text-green-600 dark:text-green-300"
      },
      purple: {
        bg: "bg-purple-100 dark:bg-purple-900",
        text: "text-purple-800 dark:text-purple-200", 
        itemText: "text-purple-600 dark:text-purple-300"
      }
    };
    return colorMap[color];
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {techStacks.map((stack, index) => {
        const colors = getColorClasses(stack.color);
        return (
          <div key={index} className={`${colors.bg} p-6 rounded-lg`}>
            <h3 className={`font-semibold ${colors.text} text-lg mb-3`}>
              {stack.category}
            </h3>
            <ul className={`${colors.itemText} space-y-2`}>
              {stack.technologies.map((tech, techIndex) => (
                <li key={techIndex}>• {tech}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
};

export default TechnologyStack;
