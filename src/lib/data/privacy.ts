/** Shaxsiy ma'lumotlar siyosati (개인정보처리방침) — Privacy Policy sahifasi uchun */
export const PRIVACY_UPDATED = "2026-11-14";
export const PRIVACY_OFFICER = {
  name: "Sardorbek",
  email: "sardor.seniorr@gmail.com",
  phone: "+82 10 6573 1333",
};

export interface PrivacySection {
  id: string;
  title: string;
  intro?: string;
  items?: string[];
  table?: { head: string[]; rows: string[][] };
}

export const privacySummary = {
  en: [
    { title: "Only what we need", text: "Nickname, phone and password to sign in; address only for delivery." },
    { title: "No card data stored", text: "Payments are handled by Toss Payments. We never see your card number." },
    { title: "You stay in control", text: "View, edit or delete your data any time from My Page or by email." },
  ],
  ko: [
    { title: "필요한 정보만", text: "로그인에 필요한 닉네임·전화번호·비밀번호, 배달 시에만 주소를 받습니다." },
    { title: "카드 정보 미보관", text: "결제는 토스페이먼츠가 처리하며, 카드 번호는 저희가 볼 수 없습니다." },
    { title: "언제든 직접 관리", text: "마이페이지나 이메일로 언제든 조회·수정·삭제할 수 있습니다." },
  ],
};

export const privacySections: Record<"en" | "ko", PrivacySection[]> = {
  en: [
    {
      id: "collect",
      title: "1. Information we collect",
      table: {
        head: ["When", "What", "Required"],
        rows: [
          ["Sign up", "Nickname, phone number, password (stored encrypted)", "Yes"],
          ["Profile", "Delivery address, profile photo, about me", "Optional"],
          ["Ordering", "Ordered dishes, amounts, order status, payment key from Toss", "Yes"],
          ["Reservations", "Date, time, number of guests, table, special requests", "Yes"],
          ["Using the site", "Login cookie, viewed and liked dishes, points history", "Automatic"],
        ],
      },
    },
    {
      id: "purpose",
      title: "2. Why we use it",
      items: [
        "To create your account and keep you signed in.",
        "To prepare, deliver and track your orders in real time.",
        "To hold your table and let the restaurant confirm your booking.",
        "To give you points (₩1,000 = 1 point) and show your history.",
        "To answer your questions and keep the service safe from misuse.",
      ],
    },
    {
      id: "retention",
      title: "3. How long we keep it",
      intro: "Your account data is deleted when you leave Starbelly. Some records must be kept longer by Korean law:",
      table: {
        head: ["Record", "Period", "Law"],
        rows: [
          ["Contracts and order cancellations", "5 years", "E-Commerce Act"],
          ["Payments and supply of goods", "5 years", "E-Commerce Act"],
          ["Customer complaints and disputes", "3 years", "E-Commerce Act"],
          ["Website access logs", "3 months", "Protection of Communications Secrets Act"],
        ],
      },
    },
    {
      id: "sharing",
      title: "4. Sharing and processors",
      intro: "We do not sell or share your data with third parties. We only use these services to run Starbelly:",
      table: {
        head: ["Company", "Task"],
        rows: [
          ["Toss Payments", "Payment processing (card, easy pay, transfer)"],
          ["Kakao", "Map on the Contact page"],
          ["MongoDB Atlas", "Secure database hosting"],
        ],
      },
    },
    {
      id: "cookies",
      title: "5. Cookies and local storage",
      items: [
        "A secure, httpOnly login cookie keeps you signed in. Scripts cannot read it.",
        "Your basket and language choice are saved in your browser (localStorage).",
        "We do not use advertising or tracking cookies.",
      ],
    },
    {
      id: "security",
      title: "6. How we protect it",
      items: [
        "Passwords are hashed with bcrypt and never stored as plain text.",
        "Prices and payments are always checked on our server.",
        "All traffic is encrypted with HTTPS in production.",
        "Only the restaurant admin can see orders and reservations.",
      ],
    },
    {
      id: "rights",
      title: "7. Your rights",
      items: [
        "See and edit your profile on My Page at any time.",
        "Ask us to correct, stop using or delete your data by email.",
        "We reply within 10 days. You can also contact the Personal Information Protection Commission (privacy.go.kr, ☎ 182).",
      ],
    },
  ],
  ko: [
    {
      id: "collect",
      title: "1. 수집하는 개인정보",
      table: {
        head: ["수집 시점", "항목", "필수 여부"],
        rows: [
          ["회원가입", "닉네임, 전화번호, 비밀번호(암호화 저장)", "필수"],
          ["프로필", "배달 주소, 프로필 사진, 자기소개", "선택"],
          ["주문", "주문 메뉴, 금액, 주문 상태, 토스 결제 키", "필수"],
          ["예약", "날짜, 시간, 인원, 테이블, 요청사항", "필수"],
          ["서비스 이용", "로그인 쿠키, 조회·좋아요한 메뉴, 포인트 내역", "자동 수집"],
        ],
      },
    },
    {
      id: "purpose",
      title: "2. 이용 목적",
      items: [
        "회원 가입 및 로그인 상태 유지",
        "주문 조리·배달 및 실시간 주문 현황 안내",
        "테이블 예약 접수 및 매장 확인",
        "포인트 적립(₩1,000당 1포인트) 및 내역 제공",
        "문의 응대 및 부정 이용 방지",
      ],
    },
    {
      id: "retention",
      title: "3. 보유 및 이용 기간",
      intro: "회원 탈퇴 시 계정 정보는 지체 없이 파기합니다. 다만 관계 법령에 따라 아래 기록은 일정 기간 보관합니다.",
      table: {
        head: ["기록", "보관 기간", "근거 법령"],
        rows: [
          ["계약 또는 청약철회 기록", "5년", "전자상거래법"],
          ["대금결제 및 재화 공급 기록", "5년", "전자상거래법"],
          ["소비자 불만 또는 분쟁 처리 기록", "3년", "전자상거래법"],
          ["웹사이트 접속 기록", "3개월", "통신비밀보호법"],
        ],
      },
    },
    {
      id: "sharing",
      title: "4. 제3자 제공 및 처리 위탁",
      intro: "개인정보를 판매하거나 제3자에게 제공하지 않습니다. 서비스 운영을 위해 아래 업체에 처리를 위탁합니다.",
      table: {
        head: ["수탁 업체", "위탁 업무"],
        rows: [
          ["토스페이먼츠", "결제 처리(카드, 간편결제, 계좌이체)"],
          ["카카오", "오시는 길 페이지 지도 제공"],
          ["MongoDB Atlas", "데이터베이스 보관"],
        ],
      },
    },
    {
      id: "cookies",
      title: "5. 쿠키 및 로컬 저장소",
      items: [
        "로그인 유지를 위해 스크립트가 읽을 수 없는 httpOnly 쿠키를 사용합니다.",
        "장바구니와 언어 설정은 브라우저(localStorage)에 저장됩니다.",
        "광고·추적 목적의 쿠키는 사용하지 않습니다.",
      ],
    },
    {
      id: "security",
      title: "6. 안전성 확보 조치",
      items: [
        "비밀번호는 bcrypt로 암호화하여 저장합니다.",
        "가격과 결제는 항상 서버에서 검증합니다.",
        "운영 환경의 모든 통신은 HTTPS로 암호화됩니다.",
        "주문과 예약 정보는 매장 관리자만 조회할 수 있습니다.",
      ],
    },
    {
      id: "rights",
      title: "7. 이용자의 권리",
      items: [
        "마이페이지에서 언제든 내 정보를 조회·수정할 수 있습니다.",
        "이메일로 개인정보의 정정, 처리 정지, 삭제를 요청할 수 있습니다.",
        "요청은 10일 이내에 처리합니다. 개인정보침해 신고센터(privacy.go.kr, ☎ 182)에도 문의할 수 있습니다.",
      ],
    },
  ],
};
