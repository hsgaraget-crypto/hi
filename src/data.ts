import { DetectiveCharacter, Mission, StudentScore } from "./types";

export const DETECTIVE_CHARACTERS: DetectiveCharacter[] = [
  {
    id: "choah",
    name: "초아 수사관 (Cho-Ah)",
    specialty: "개인정보 기동 수사",
    avatarUrl: "🛡️",
    description: "민감한 친구의 집 주소나 전화번호 수집을 감시하는 기동 보조 전문가입니다.",
    perks: "개인정보 힌트 카드 2장 보너스"
  },
  {
    id: "soori",
    name: "수리 수사관 (Soo-Ri)",
    specialty: "저작권 및 CCL 심층 분석",
    avatarUrl: "🎨",
    description: "크리에이티브 커먼즈 라이선스의 이중 필터를 눈동자로 해독하는 엄격한 지적재산 분석가입니다.",
    perks: "저작권 사건 분석용 돋보기 지원"
  },
  {
    id: "minjun",
    name: "민준 수사관 (Min-Jun)",
    specialty: "사이버 예절 및 마음 치료 수사",
    avatarUrl: "💬",
    description: "상대방의 마음 상처를 치료해 줄 격려 언어 백신을 조제하는 부드러운 평화 수호 수사관입니다.",
    perks: "악플 자동 필터링 무기 장착"
  },
  {
    id: "jiwoo",
    name: "지우 수사관 (Ji-Woo)",
    specialty: "가짜 뉴스 방범 팩트체커",
    avatarUrl: "🔍",
    description: "교묘하게 설계된 허소문 기사들의 최초 출처를 고속 레이더로 파헤칩니다.",
    perks: "출처 추적 탐지용 고기능 현미경"
  }
];

export const BUILTIN_MISSIONS: Mission[] = [
  {
    id: "mission-1",
    title: "MISSION 01: 개인정보 유출 사건",
    theme: "privacy",
    description: "친구가 공유 단톡방에 다른 친구 집 주소 주소와 전화를 허락 없이 공유하며 '오늘 마라탕 파티 올 사람 여기 주소 공유할게!'라고 대피를 자처했습니다. 수사관으로서 어떻게 행동해야 할까요?",
    badgeName: "개인정보 보안관 배지",
    badgeIcon: "🔐",
    points: 25,
    hint: "개인정보는 일상에서 다른 사람들과 마음대로 공유해서는 안 되는 소중한 개인의 영역이랍니다!",
    quote: "개인정보의 범위(이름, 번호, 주소, 사진 등)를 이해하고 공유의 위험성을 인지합시다.",
    imageUrl: "https://png.pngtree.com/png-vector/20260517/ourlarge/pngtree-cyber-security-shield-and-padlock-blue-neon-glow-wireframe-vector-icon-png-image_1933240.webp",
    options: [
      {
        text: "대박 과자 파티라며 신나서 단톡방 모든 친구와 다른 그룹방에도 주소를 마구 퍼뜨린다.",
        feedback: "오답! 친구의 집 주소를 무단으로 알리고 전파하면 타인의 사생활 노출 및 범죄 연계 우려가 커요.",
        isCorrect: false
      },
      {
        text: "친구에게 연락처와 주소는 위험한 개인정보임을 친절히 명시한 뒤 게시글을 재빨리 지우도록 조치한다.",
        feedback: "정답! 개인정보의 범위와 유출 위험성을 올바르게 경고하고 삭제 조치를 유도한 수사관의 아주 품격 있는 행동입니다.",
        isCorrect: true
      },
      {
        text: "내가 올린 것만 아니니 모르는 척 무시하고 나중에 마라탕 파티에 몰래 참석한다.",
        feedback: "오답! 방관은 사이버 범죄 예방에 도움이 되지 않습니다. 우리 수사대는 정의롭게 안전망을 지킵니다.",
        isCorrect: false
      }
    ]
  },
  {
    id: "mission-2",
    title: "MISSION 02: 저작권 이미지 무단 침해",
    theme: "copyright",
    description: "발표 숙제에 쓸 이쁜 그림을 인터넷 포털 블로그에서 발견했습니다. 그냥 비상업적 공부 용도인데 무단 다운로드해서 워터마크도 지우고 발표에 직접 사용해도 무방할까요?",
    badgeName: "저작권 연합 훈장",
    badgeIcon: "📜",
    points: 25,
    hint: "인터넷 이미지도 어떤 라이선스 조건(CCL 등)이 설정되어 있는지 세심한 확인이 약속입니다.",
    quote: "타인의 창작물을 존중하는 것이 수사관의 보편적인 신조이자 품행입니다.",
    imageUrl: "https://media.istockphoto.com/id/928334318/vector/digital-law-icon-set-line-series.jpg?s=612x612&w=0&k=20&c=6ea1D2B6TCGT3Fbzlxq3-3MP0XpKH4eu01rVqJpWTE=",
    options: [
      {
        text: "출처가 표시되면 디자인을 해치니까, 표시를 아예 빼버리고 내가 직접 수정한 척 올린다.",
        feedback: "오답! 타인의 원작을 날조하고 변질시키는 행위는 심각한 저작권 남용이자 침해입니다.",
        isCorrect: false
      },
      {
        text: "창작자의 성명, 출처 주소를 또박또박 적고 CCL 이용 허가 범위(비상업적, 변형 금지 등)에 맞는지 검토한다.",
        feedback: "정답! 창작물에 고마움의 예의를 지키고 CCL 등 규칙 조항을 준수한 모범 지적보안관입니다.",
        isCorrect: true
      },
      {
        text: "개인이 공부용으로 쓰는 보조자료이니까 출처 따위 무시하고 상단 로고만 살짝 잘라서 쓴다.",
        feedback: "오답! 개인 목적이어도 원작자의 동의나 합당한 출처 표기를 숨기면 안 됩니다.",
        isCorrect: false
      }
    ]
  },
  {
    id: "mission-3",
    title: "MISSION 03: 가짜 뉴스 판별 수사",
    theme: "factcheck",
    description: "'어제 외계 반려 멍멍이가 교장실에 낙하해 전산망을 해킹했다!'는 자극적인 모의 포스터와 가짜 소문이 학생 SNS에 급속도로 번지고 있습니다. 수사관인 임무는?",
    badgeName: "팩트체크 마스터 배지",
    badgeIcon: "🤖",
    points: 25,
    hint: "정보의 흥미성만 따지지 말고 기사의 언론 기관이나 공신력 있는 증거들을 면밀히 대조해요.",
    quote: "SNS의 자극적인 정보들을 맹신하지 않고 팩트체크 및 분석 도구를 활용합니다.",
    imageUrl: "https://static.vecteezy.com/system/resources/previews/071/269/747/non_2x/fact-checking-and-information-literacy-verifying-information-in-the-digital-age-set-of-magnifying-glass-symbols-illustrating-the-crucial-need-to-verify-information-vector.jpg",
    options: [
      {
        text: "내용이 너무 유쾌하니까 재빨리 스크롤해 단체 톡방에 복제 링크를 연합 공유한다.",
        feedback: "오답! 신뢰도가 떨어지거나 허위로 조작된 정보를 공유하는 것은 혼란을 야기하는 가짜 뉴스 유포죄입니다.",
        isCorrect: false
      },
      {
        text: "기사의 구체적 소스, 사실 여부를 검증될 때까지 절대 공유하지 않고 정식 포털의 오피셜 공지 사항을 크로스 체크한다.",
        feedback: "정답! 눈을 홀리는 가짜 단어들을 공식적인 수사력으로 가려낸 유능한 팩트 지휘관의 진가입니다.",
        isCorrect: true
      },
      {
        text: "친구들에게 '이거 진짜래!' 하면서 직접 물어보아 조회수나 끌어올려 본다.",
        feedback: "오답! 다른 미성숙한 의견들에 소문을 동의하는 악성 유입은 탐정 행동으로 옳지 않습니다.",
        isCorrect: false
      }
    ]
  },
  {
    id: "mission-4",
    title: "MISSION 04: 사이버 예절 지키기",
    theme: "etiquette",
    description: "학급 전산망에서 소그룹 퀴즈 중 한 학우가 0점을 받아 우연히 패배하자, 익명의 계정이 '엄청 멍청하네', '그렇게 살면 안 됨' 등의 악의 깊은 메일과 욕설 채팅을 올렸습니다.",
    badgeName: "아름다운 에티켓 왕관",
    badgeIcon: "👑",
    points: 25,
    hint: "모니터 너머의 아바타에도 우리와 똑같은 따뜻한 감정이 숨 쉬며 뛰고 있답니다.",
    quote: "익명 기호 뒤에 비겁하게 숨지 않고 타인의 감정을 헤아리는 진심 어린 언어를 사용합시다.",
    imageUrl: "https://media.istockphoto.com/id/1472241943/vector/cyber-bullying-icon-set-it-included-icons-such-as%20bully-social-abuse-harassment-violent.jpg?s=612x612&w=20&c=w6y8J68JgO9ujHVY_hUhZetEEhY3oywkUsQIOGPaPBk=",
    options: [
      {
        text: "내가 피해자가 아니기 때문에 보복당하지 않게 모른 척하며 다른 채널로 대피해 구경한다.",
        feedback: "오답! 방관 또한 괴롭힘을 묵시적으로 지지해 주는 나약한 행동입니다.",
        isCorrect: false
      },
      {
        text: "악플을 제어하기 위해 신고 버정을 사용해 로그를 보존하고, 피해 급우에게 격려와 응원의 따듯한 문구를 선물한다.",
        feedback: "정답! 수사대 배지의 참뜻을 깨달았군요! 적극적 상호 존중과 올바른 인터넷 정원 가꾸기의 챔피언입니다.",
        isCorrect: true
      },
      {
        text: "익명의 힘을 빌려 '너도 엄청 못한다'라며 더 험악한 멸시 비속어를 섞어 똑같이 공격해 준다.",
        feedback: "오답! 복수는 똑같이 사이버 폭력을 자행하는 타락한 수사관의 나쁜 지름길입니다.",
        isCorrect: false
      }
    ]
  }
];

export const INITIAL_CLASS_SCORES: StudentScore[] = [
  {
    studentName: "김수사 (Detective Kim)",
    privacyScore: 80,
    copyrightScore: 60,
    etiquetteScore: 100,
    completedAt: "2026-06-09 14:22"
  },
  {
    studentName: "이탐정 (Detective Lee)",
    privacyScore: 90,
    copyrightScore: 85,
    etiquetteScore: 95,
    completedAt: "2026-06-10 09:12"
  },
  {
    studentName: "박정보 (Detective Park)",
    privacyScore: 100,
    copyrightScore: 40,
    etiquetteScore: 80,
    completedAt: "2026-06-08 11:45"
  }
];

export const DESIGN_JOURNAL_DATA = [
  {
    sectionId: "concept",
    title: "1. 기획 배경과 에듀테크 가치",
    subtitle: "5학년 실생활 밀착형 의사결정 시뮬레이션",
    content: "5학년 디지털 기술의 활용 단원의 사이버 공간 정보 윤리를 재미 가득한 게임형 시나리오로 구현했습니다. 무리한 이론 주입 수업에서 벗어나 학생들이 가상의 사이버 탐정이 되어 스스로 탐문하고 올바른 결정을 해나가는 미션 기반 에듀테크 혁신을 이룹니다."
  },
  {
    sectionId: "features",
    title: "2. 게이미피케이션 & 화면 설계",
    subtitle: "개인화 캐릭터 및 성취 보상 체계",
    content: "선택지에 따른 실시간 정오답 피드백, 획득한 포인트에 부합하는 한정 배지 발급, 나만의 정보 윤리 수사관 인증서 실시간 출력을 지원합니다. 초등 학습자가 능동적으로 참여할 수 있도록 직관적 인터랙티브 디자인(Micro UI)을 핵심 철학으로 삼았습니다."
  },
  {
    sectionId: "algorithm",
    title: "3. 지능형 AI 수사 알고리즘",
    subtitle: "Gemini API-기반 교육 지원 모델",
    content: "구글 AI 스튜디오의 강력한 Gemini 3.5 모델을 서버사이드에서 제어해, 기존에 준비된 시나리오 이외에도 실시간으로 5학년 맞춤형 사건들을 무제한 자동 제작합니다. 오답 데이터를 교사 대시보드에 즉각 전달하고, 거대 언어 모델이 학급의 난점을 종합하여 한 문장 피드백 및 내일의 보충 활동 놀이 지도안을 브레인스토밍해 줍니다."
  },
  {
    sectionId: "contrast",
    title: "4. 기존 교육 자료와의 차별성",
    subtitle: "주입식 교과서에서 반응형 메타 인지 학습으로",
    content: "교사 중심 단방향 지도를 실시간 학생 지향 데이터 맞춤 가치로 전이시킵니다. 수집된 활동 로그는 고스란히 저장되어 교사용 학급 오답 지표에 기여합니다. AI 수사 조수를 통해 끝없는 디지털 인권 상황을 연습할 수 있습니다."
  }
];
