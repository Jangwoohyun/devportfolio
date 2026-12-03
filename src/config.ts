export const siteConfig = {
  name: "장우현",
  title: "AI를 활용하는 데이터 분석가",
  description: "Portfolio website of Ryan Fitzgerald",
  accentColor: "#f0d3a8",
 social: {
    email: "whjang789@naver.com",
     github: "https://github.com/Jangwoohyun",
  },
  aboutMe:
    "AI를 활용해 더 빠르고 정확하게 데이터를 해석하는 분석가입니다. Python을 메인 툴로 사용하며, Gemini·GPT·Claude 등 다양한 AI를 분석 워크플로우에 결합해 생산성을 극대화합니다. 데이터 정제부터 시각화, 패턴 분석까지, 숫자가 말하는 이야기를 명확한 인사이트로 번역합니다.",
  skills: ["Python", "Pandas", "Matplotlib", "Seaborn", "Google Colab", "Excel (Power Query)","Generative AI (Gemini, GPT, Claude)"],
  projects: [
    {
      name: "파이썬 기반 공공·공개 데이터 탐색적 분석(EDA) 및 시각화",
      description:
        "파이썬 데이터 분석 전공 실습의 일환으로, 결측치·이상치가 포함된 원본 데이터를 Pandas로 정제하고 Matplotlib·Seaborn으로 시각화하여 변수 간 핵심 패턴을 도출한 미니 프로젝트입니다.",
      link: "https://github.com/Jangwoohyun",
      skills: ["Python", "Pandas", "Matplotlib", "Seaborn", "Google Colab"],
    },
    {
      name: "빅데이터 통계 분석 및 회귀 모델링 실습",
      description:
        "상관분석, 가설 검정, 다중선형회귀 등 통계 기법을 Python으로 구현하여 데이터 간 인과관계를 검증하고, 생성형 AI를 활용해 통계 해석과 결과 리포팅 과정을 효율화했습니다.",
      link: "https://github.com/Jangwoohyun",
      skills: ["Python", "Statistics", "Regression", "Google Colab", "Generative AI"],
    },
    {
      name: "딥러닝 기초 신경망 모델 구현 및 성능 개선 실험",
      description:
        "딥러닝 교과 과정과 연계해 Google Colab 환경에서 인공신경망(ANN/CNN) 기반 분류·예측 모델을 구축하고, 하이퍼파라미터 튜닝과 학습 곡선 분석을 통해 모델 정확도를 개선한 실험 프로젝트입니다.",
      link: "https://github.com/Jangwoohyun",
      skills: ["Python", "Deep Learning", "Google Colab", "Generative AI"],
    },
  ],
  experience: [
    {
      company: "Tech Company",
      title: "Senior Software Engineer",
      dateRange: "Jan 2022 - Present",
      bullets: [
        "Led development of microservices architecture serving 1M+ users",
        "Reduced API response times by 40% through optimization",
        "Mentored team of 5 junior developers",
      ],
    },
    {
      company: "Startup Inc",
      title: "Full Stack Developer",
      dateRange: "Jun 2020 - Dec 2021",
      bullets: [
        "Built and launched MVP product from scratch using React and Node.js",
        "Implemented CI/CD pipeline reducing deployment time by 60%",
        "Collaborated with product team to define technical requirements",
      ],
    },
    {
      company: "Digital Agency",
      title: "Frontend Developer",
      dateRange: "Aug 2018 - May 2020",
      bullets: [
        "Developed responsive web applications for 20+ clients",
        "Improved site performance scores by 35% on average",
        "Introduced modern JavaScript frameworks to legacy codebases",
      ],
    },
  ],
  education: [
    {
      school: "University Name",
      degree: "Bachelor of Science in Computer Science",
      dateRange: "2014 - 2018",
      achievements: [
        "Graduated Magna Cum Laude with 3.8 GPA",
        "Dean's List all semesters",
        "President of Computer Science Club",
      ],
    },
    {
      school: "Online Platform",
      degree: "Full Stack Development Certificate",
      dateRange: "2019",
      achievements: [
        "Completed 500+ hours of coursework",
        "Built 10+ portfolio projects",
        "Specialized in React and Node.js",
      ],
    },
  ],
};
