import { Mission } from "./types";

/**
 * Generates an extremely rich, detailed cyber information ethics case on the client side.
 * This guarantees 100% offline compatibility, zero latency, and flawless static-app deployment.
 */
export function generateClientSideCase(theme: "privacy" | "copyright" | "etiquette"): Mission {
  const timestamp = Date.now();
  const id = `dyn-${theme}-${timestamp}`;

  // Combinatorial library of scenario components to produce maximum diversity!
  const characters = [
    { name: "민우 (Min-Woo)", avatar: "🧑‍💻" },
    { name: "지우 (Ji-Woo)", avatar: "👩‍💻" },
    { name: "서아 (Seo-A)", avatar: "👧" },
    { name: "찬결 (Chan-Gyeol)", avatar: "👦" },
    { name: "예나 (Ye-Na)", avatar: "👩" }
  ];

  const character = characters[timestamp % characters.length];

  if (theme === "privacy") {
    const privacyScenarios = [
      {
        title: "SNS 실시간 위치 추적 소동",
        description: `${character.name}가 온라인 학급 단톡방에서 '지금 우리 아파트 놀이터에서 컵떡볶이 먹을 사람 모여라! 우리 집 주소는 XX아파트 OO동이고, 비밀번호는 1234야!'라며 다급하게 공유 글을 올렸습니다. 이미 여러 친구가 해당 내용을 캡처한 상황입니다.`,
        correctOption: {
          text: "단톡방 친구들에게 주소와 동/호수 및 공동현관 비번을 즉각 폭로하는 행위의 극심한 해킹 및 안전 사고 위험을 상냥히 알리고, 해당 톡 메시지를 즉시 삭제하도록 권면하고 캡처본 유포를 근절합니다.",
          feedback: "정궁의 수사관다운 멋진 판단입니다! 주소와 공동현관 비밀번호 등은 물리적 사생활 공간 침범 및 무단 주입 공격으로 이어져 심각한 범죄를 초래할 수 있으니 수시로 예방하는 것이 최선입니다!"
        },
        wrongOptions: [
          {
            text: "주변 친구들에게 어차피 놀이 공간 비밀은 공유되어야 한다며 다른 지역 온라인 커뮤니티에도 주소를 퍼뜨린다.",
            feedback: "잘못된 선택입니다! 친구의 안전을 보장하기는커녕 개인 식별 정보를 2차 유출하여 추가 사생활 위협에 가담하는 나쁜 지름길입니다."
          },
          {
            text: "인터넷에 이미 노출된 상황이니 신경 쓰지 않고 혼자서 컵떡볶이만 맛있게 얻어먹고 조용히 사라진다.",
            feedback: "잘못된 선택입니다! 수사관은 반 친구들의 공동체 주권 확보와 개인정보 보호 네트워크의 안전을 지탱해 주는 역할을 해야 합니다."
          }
        ],
        hint: "개인 정보에는 주택 위치 정보뿐 아니라 가족 비밀번호, 사적인 생활 동선까지 모두 귀속됩니다."
      },
      {
        title: "스마트폰 전화번호부 무단 판매원 사건",
        description: `클래스 친구인 ${character.name}가 가짜 '사이버 용돈 기부 앱' 광고를 본 후, 추가 적립 캐시를 받으려 스마트폰 주소록에 등록된 반 친구 수십 명의 실명과 연락처, 집 전화번호를 주소록 업로드 버튼을 눌러 제출하려 고민하고 있습니다.`,
        correctOption: {
          text: "타인의 전화번호 및 이름 역시 나의 동의 없이 무단으로 대외 양도될 수 없는 엄밀한 타인 소유의 개인정보임을 논리적으로 강조하고, 모임 주소록 업로드를 즉각 제지하여 친구들의 연락처 자산을 파해하여 지킵니다.",
          feedback: "정확한 정보 보호관의 면모입니다! 전화번호부는 대량의 제3자 개인정보 결합 자산이므로, 소량의 미끼 보상을 위해 업로드하는 순간 스팸 발송이나 보이스 피싱 범죄로 변질될 수 있습니다."
        },
        wrongOptions: [
          {
            text: "주소록을 올리기만 해도 게임머니 보상이 나온다 하니, 나도 같이 협조해서 친구들 전화번호 목록을 일사천리로 보내준다.",
            feedback: "오답입니다. 나뿐만 아니라 반 친구 전체의 연락 매개체를 외부 불법 사기 조직에 방출하는 도덕적 파산 행위에 수사관이 동참해서는 안 됩니다."
          },
          {
            text: "어차피 친구들은 내가 올렸다는 증거를 모르니 조용히 주소록만 올리고 게임 캐시 아이템을 쇼핑한다.",
            feedback: "오답입니다. 가치가 수사 기록부에 등재된 5학년 수준 소양의 정보수사관이라면 도덕적 책임을 속이거나 은폐하지 않습니다."
          }
        ],
        hint: "남의 전화번호를 주인 동의 없이 외부 애플리케이션이나 마케팅 채널에 제출하는 행동은 불법 영리 목적 유출에 걸릴 수 있습니다."
      }
    ];

    const instance = privacyScenarios[timestamp % privacyScenarios.length];
    return {
      id,
      title: `🚨 [긴급수사] ${instance.title}`,
      theme,
      description: instance.description,
      options: [
        { ...instance.correctOption, isCorrect: true },
        { ...instance.wrongOptions[0], isCorrect: false },
        { ...instance.wrongOptions[1], isCorrect: false }
      ].sort(() => Math.sin(timestamp) - 0.5), // Pseudo-randomly shuffle based on timestamp
      badgeName: "AI 개인정보 정화 고글",
      badgeIcon: "👓",
      points: 25,
      hint: instance.hint
    };
  } else if (theme === "copyright") {
    const copyrightScenarios = [
      {
        title: "출처 지우개와 AI 카피캣 소동",
        description: `학급 과제 블로그에서 ${character.name}가 인터넷 작가의 미술 일러스트레이션 뒷배경 워터마크(출처 직인)를 포토샵 기술로 교묘하게 깎아 없앤 후, 과제 파일 표지에 붙여놓고 '제가 주말 동안 고생해서 창작한 삽화입니다!'라며 극찬 평가를 유도하고 있습니다.`,
        correctOption: {
          text: "타인의 미술 저작물에 대한 최소한의 성의 표시와 CCL 마크, 성명을 기재하는 법규를 차분히 가르쳐주고, 본인이 창제한 창작물인 양 거짓 변증하는 행동은 위작 행위임을 온화하나 단호하게 각성시켜 출처를 표기하게 합니다.",
          feedback: "훌륭한 양심 해결사입니다! 원저작물을 변질시키고 출처 수식을 은닉하는 것은 미술의 가치와 창작가의 저항력을 훼손하는 저작물 위작죄 성향에 가까우므로, 반드시 정당한 정보 고지가 지향되어야 옳습니다!"
        },
        wrongOptions: [
          {
            text: "워터마크를 완벽히 가려주는 AI 툴 지우개 앱 목록을 추가로 전수하여 더욱 깨끗하고 영리하게 도둑 사용하라고 추천해준다.",
            feedback: "오답입니다! 기술적 수단으로 원저작권 정보를 파괴하는 기술을 가르쳐주는 악동 탐정이 되어서는 곤란합니다."
          },
          {
            text: "어차피 교실 내부 게시판 전산망에서만 보아주는 한시적 과제물이므로 예쁜 필터를 발라 장려 점수를 높게 박수 쳐준다.",
            feedback: "오답입니다! 사적으로 이용하더라도 타인의 지적 가치는 보전받아야 하며, 학생 시기부터 지적 재산 예의 준수는 생활화되어야 마땅합니다."
          }
        ],
        hint: "저작권 및 CCL 규칙 준수와 정직한 이름 기재는 디지털 세상 모든 작가에 대한 존중입니다."
      },
      {
        title: "음원 출처 슬그머니 침해 사건",
        description: `${character.name}가 개인 숏폼 릴스 비디오를 만들면서 유명 유튜버의 작곡 무료 음원을 다운받았습니다. 하지만 작가가 정해둔 '상업적 사용 비허용 및 출처 반드시 표시' 조건을 가뿐하게 무시하고 비디오에 배경음으로 통째로 삽입하여 유료 홍보를 진행하고 있습니다.`,
        correctOption: {
          text: "작곡 작가가 기재한 크리에이티브 커먼즈(CCL) 조건을 올바르게 가르쳐준 후, 상업적 활용 정지 및 적정 규격의 저작자 표기문을 고정 댓글로 당당하게 삽입할 것을 긴급 유도합니다.",
          feedback: "대단해요! CCL(Creative Commons License) 조건을 면밀히 파악하여 오남용을 미리 막아낸 똑소리 나는 훌륭한 저작권 수사관의 안목을 보여주셨습니다."
        },
        wrongOptions: [
          {
            text: "음악 속도를 미세하게 2배속 올려버리면 저작권 필터에 걸리지 않으니 사운드 엔지니어처럼 교묘하게 장수하며 쓰도록 종용한다.",
            feedback: "오답입니다! 음원에 불법적인 왜곡을 가하는 행위는 동일성유지권을 추가로 교란하는 2중 지적재산 침해 중죄에 근접합니다."
          },
          {
            text: "유명한 음악이고 좋은 분위기가 나니까 조회수가 폭발할 때까지 침묵하다가 경고가 오면 계정을 순식간에 탈퇴하자고 합의한다.",
            feedback: "오답입니다! 저작권 침해를 조직적으로 방관하고 회피하며 법률 책임을 조롱하는 발상은 정의의 탐정 자질에 상치되는 부적절한 태도입니다."
          }
        ],
        hint: "CCL 마크 속 사람 모양, 돈 금지 표시 등(BY, NC 등) 라이선스 문자가 지시하는 방향을 꼼꼼히 관찰하세요."
      }
    ];

    const instance = copyrightScenarios[timestamp % copyrightScenarios.length];
    return {
      id,
      title: `🚨 [긴급수사] ${instance.title}`,
      theme,
      description: instance.description,
      options: [
        { ...instance.correctOption, isCorrect: true },
        { ...instance.wrongOptions[0], isCorrect: false },
        { ...instance.wrongOptions[1], isCorrect: false }
      ].sort(() => Math.sin(timestamp + 1) - 0.5),
      badgeName: "AI 지적재산 수호 배지",
      badgeIcon: "🔮",
      points: 25,
      hint: instance.hint
    };
  } else {
    // etiquette Theme
    const etiquetteScenarios = [
      {
        title: "가면 뒤의 비겁한 익명 악플러 사냥",
        description: `학급 익명 유머방에서 ${character.name}가 짝궁 친구를 목표로 삼아 '어제 달리기 시합 때 멧돼지처럼 뒤통수 깨지고 넘어진 애 진짜 바보다!'라며 비아냥대는 동물 합성 사진과 조롱성 악담 은어를 익명의 아이디 뒤에 숨어 대대적으로 배포하고 있습니다.`,
        correctOption: {
          text: "익명성 가면에 숨어 상대의 인격을 괴롭히는 사이버 학교폭력의 심성을 밝히 알리고, 언어 순화를 주문하며 해당 악의적 합성본을 즉각 파헤쳐 로그를 전산 교사에게 인계 후 삭제 정당성을 고수하도록 이끕니다.",
          feedback: "완전한 정의감입니다! 익명이 누릴 수 있는 악의적 혜택은 사이버 인권 침해에 가까우므로, 폭력 증거를 바르게 모아 해결하고 피해자를 따뜻이 수호한 정예 탐정이십니다!"
        },
        wrongOptions: [
          {
            text: "너무 재밌는 개그 밈이라고 웃으며 나도 부계정 익명 아이디를 즉석 생산해 'ㅋㅋ 내말이 진짜 핵폭망각' 이라는 자극성 댓글들을 배급한다.",
            feedback: "최악의 동조 행위입니다! 익명의 저격에 추가 폭력을 조율하는 배짱은 사이버 공간의 독버섯을 키우는 파괴적 작용에 불과합니다."
          },
          {
            text: "어차피 친구를 지목한 실명이 들어있지 않으니 모르는 체하고, 다른 소셜 패키지나 인플루언서 패러디 영상만 감상한다.",
            feedback: "오답입니다! 방관하는 자 또한 주변 공동체의 안전 질서를 가꾸는 예방 책임에서 완전히 자유로울 수는 없는 법입니다."
          }
        ],
        hint: "모니터 뒤에 마주하고 있는 이의 눈가에도 나와 똑같은 소중하고 눈물 흘리는 자아가 거주합니다."
      },
      {
        title: "패배 후 채팅창 비하 및 은어 도배 소동",
        description: `학기말 반별 친근 모바일 축구 도중, 게임에서 대패하자 화를 참지 못한 ${character.name}가 온갖 거친 채팅 은어와 비어(\'개극혐\', \'느그수준\' 등) 및 공격적 도발 신호를 학급 공식 채팅 채널에 70회 연속 도배하며 친구들을 눈살 찌푸리게 유인하고 있습니다.`,
        correctOption: {
          text: "게이머로서의 품격 및 건강한 대화의 소중함을 주입 가치로 일깨워주고, 격앙된 자존심을 어루만져 주며 예쁜 대화 규칙과 공존 플레이 약속을 가이드하고, 화가 가라앉으면 모두에게 사과하도록 권장합니다.",
          feedback: "진정한 감성 리더십 탐정입니다! 도배 행렬과 거친 비속어 뒤에 숨어 상대의 자존망을 허무는 행동을 부드럽게 대화 요법으로 수리해 준 은하수급 윤리 전문가라 칭할 수 있습니다!"
        },
        wrongOptions: [
          {
            text: "게임에서 처참히 진 모둠원들이 멍청하긴 하니까, 나도 옆에서 'ㄹㅇ 축구 실력 실화냐 발가락만도 못하네'라고 맞장구치며 한 술 더 뜬다.",
            feedback: "부당한 협력입니다! 욕설과 멸시의 추가 낙인은 사이버 스포츠맨십을 철저히 짓이겨 반의 우정을 파괴시키는 지름길입니다."
          },
          {
            text: "친구가 얼마나 심하게 욕설 도배를 벌이든지 전혀 눈치 보지 않고 조용히 채팅 알림만 소음 공해 처리해 차단한 후 딴청 피운다.",
            feedback: "오답입니다! 소속된 지식 수사대원이라면 괴롭힘당하거나 공해가 일어난 소통 정원의 정상화를 가볍게 포기해서는 안 됩니다."
          }
        ],
        hint: "온라인 글에는 그 문장을 작성하는 이의 얼굴과 눈빛이 그대로 인격 마크로 낙인 찍힙니다."
      }
    ];

    const instance = etiquetteScenarios[timestamp % etiquetteScenarios.length];
    return {
      id,
      title: `🚨 [긴급수사] ${instance.title}`,
      theme,
      description: instance.description,
      options: [
        { ...instance.correctOption, isCorrect: true },
        { ...instance.wrongOptions[0], isCorrect: false },
        { ...instance.wrongOptions[1], isCorrect: false }
      ].sort(() => Math.sin(timestamp + 2) - 0.5),
      badgeName: "AI 상호 존중 왕관",
      badgeIcon: "👑",
      points: 25,
      hint: instance.hint
    };
  }
}

/**
 * Perform classroom analytics based on student scores entirely on the client side.
 * This analyzes weak concepts, proposes custom lesson planning, and crafts offline consulting.
 */
export function generateClientSideAnalytics(scores: any[]) {
  // Compute means
  const count = scores.length;
  if (count === 0) {
    return {
      summary: "현재 제출된 대원들의 수사 실적 성적이 없습니다.",
      supplementIdeas: ["학생들의 개인 정보 수릿값을 확보하면 AI 분석이 가동됩니다."],
      lowestTheme: "없음"
    };
  }

  const avgPrivacy = Math.round(scores.reduce((sum, s) => sum + s.privacyScore, 0) / count);
  const avgCopyright = Math.round(scores.reduce((sum, s) => sum + s.copyrightScore, 0) / count);
  const avgEtiquette = Math.round(scores.reduce((sum, s) => sum + s.etiquetteScore, 0) / count);

  // Lowest concept
  let lowestTheme = "개인정보 보호";
  let minScore = avgPrivacy;

  if (avgCopyright < minScore) {
    minScore = avgCopyright;
    lowestTheme = "저작권 저촉 및 창작권 표기";
  }
  if (avgEtiquette < minScore) {
    minScore = avgEtiquette;
    lowestTheme = "사이버 예절 및 익명 폭력 방지";
  }

  let summary = "";
  let supplementIdeas: string[] = [];

  if (lowestTheme === "개인정보 보호") {
    summary = `데이터 수사 결과, 학급 대원들이 스마트폰 공유 앱이나 실시간 파티 등 '사적 사생활 주소 복합 요소'의 경계 구분을 생략하고 유포하려는 습성에 매우 취약할 우려(평균 ${avgPrivacy}점)가 점검되었습니다.`;
    supplementIdeas = [
      "모둠 친구들끼리 가상의 '나만의 1급 기밀 보안 박스'를 도화지에 작성해보고, 실명/집 주소/사진 등 등급별 가치 매기기 보충 활동",
      "학교 운동장에서 '정보 유출 숨바꼭질': 악당 포스터 비밀번호 카드를 교실 구석에 숨기고 안전하게 봉인 수거해오기",
      "보안관 배지 스티커를 부모님의 스마트폰 개인정보 설정 창에 부착해주는 '1일 효도 보안 코치' 미션 홈링크 도입"
    ];
  } else if (lowestTheme === "저작권 저촉 및 창작권 표기") {
    summary = `종합 검증 보고에 따르면, 대원들은 인터넷 검색에서 다운로드 기재한 타인 이미지나 소스의 마크 훼손이나 무단 날조에 대한 윤리적 통찰(평균 ${avgCopyright}점)이 현격히 오답 추이를 형성했습니다.`;
    supplementIdeas = [
      "국내/외 크리에이티브 커먼즈 라이선스(CCL)의 4개 핵심 제한 딱지(사람, 달러금지, 회전화살표)를 조합해 짝꿍과 카드 매칭하는 'CCL 짝 맞추기 마스터 보드 게임'",
      "나의 예쁜 미술 과제물 구석에 '공공누리'나 창작자 사인 직인을 개성 있게 수놓아보고 친구 작품에 배려 덧글 쓰기 창작 활동",
      "무단 변조 및 상업적 사용 블로그 침해 기사의 오보 상황을 탐색용 팩트체크 현미경 카드로 수색해내는 '가짜 저작 도둑을 검거하라 오프라인 퀴즈'"
    ];
  } else {
    summary = `사이버 관계망 지표에 의하면, 익명 가면 상황에서의 즉각적인 비난 동조나 승패 예속 도배 및 거친 비속어를 여과 없이 자행하는 감정 언어 소모(평균 ${avgEtiquette}점)가 심각하게 낮게 진단되었습니다.`;
    supplementIdeas = [
      "익명 뒤에 숨지 않기! 검정 도화지 가면 뒤에 따뜻한 응원 편지글을 숨겨두어 짝꿍에게 무기명 힐링 우체통 배송해주는 '비밀 수호천사 우체통'",
      "온라인 비속어를 예쁜 학급 한글 초성 단어로 순화하여 속사포 고백하는 '비어 정화 바이러스 격파 타자 소동' 놀이 활동",
      "친구의 온라인 아바타 실수를 비난하기 전, 3초 동안 숨을 참으며 상대의 자아 수호 권리를 배려해주는 '3초 눈빛 탐정 포즈' 훈련 및 실천일기"
    ];
  }

  return {
    summary,
    supplementIdeas,
    lowestTheme
  };
}
