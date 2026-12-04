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
      company: "whtex (원단 도소매)",
      title: "매장 운영 및 데이터 관리",
      dateRange: "2022 - 2026",
      bullets: [
        "동대문종합시장 내 원단 도매 매장 운영, 여성복 브랜드·디자이너 대상 B2B 발주 및 출고 관리 수행",
        "4개년(2022–2026) 주문 및 출고 기록을 Excel Power Query로 통합·정제하여 정형 데이터셋 구축",
        "B2B 디지털 명함 제작 및 온라인 홍보 채널 기획 등 거래처 확대를 위한 마케팅 업무 지원",
      ],
    },
  ],
 education: [
    {
      school: "서울사이버대학교",
      degree: "빅데이터 전공 (학사)",
      dateRange: "2023 - 2027 (졸업 예정)", // 실제 입학 연도에 맞게 수정해 주세요
      achievements: [
        "주요 이수 과목: 파이썬데이터분석, 빅데이터통계분석, 딥러닝, 데이터기초수학",
        "Google Colab과 Python을 활용해 데이터 전처리, 시각화 및 기초 머신러닝·딥러닝 모델링 실습 수행",
        "실무와 학업을 병행하며 실제 데이터를 바탕으로 한 탐색적 데이터 분석(EDA) 역량 배양",
      ],
    },
  ],
};
