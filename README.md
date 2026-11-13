# 🍽️ Starbelly — React Frontend

> 레스토랑 주문·결제·예약 서비스의 프론트엔드입니다.
> 백엔드: [Starbelly-admin](https://github.com/Edwardd-stack/Starbelly-admin)

| | |
| --- | --- |
| **Stack** | React 19 · TypeScript · Vite · Redux Toolkit · MUI · React Router v7 |
| **기타** | Toss Payments SDK · Socket.IO Client · i18next (한국어/English) · Kakao Map · Swiper |

## ✨ 화면 / 기능

| 페이지 | 내용 |
| --- | --- |
| **Home** | 인기 메뉴 슬라이더, 신메뉴, 포인트 랭킹 (API 연동) |
| **Menu** | 카테고리 · 정렬(신메뉴/인기/조회/가격) · 검색 · 페이지네이션 |
| **Menu 상세** | 이미지 갤러리, 좋아요, 수량 선택, 같은 카테고리 추천 |
| **장바구니** | localStorage 유지, 무료 배달까지 남은 금액 표시 — 주문 시 **수량만 전송**, 금액은 서버 계산 |
| **Orders** | 결제 대기/조리 중/완료 탭, **토스 결제위젯**, 주방 완료 시 **실시간 갱신** + 포인트 알림 |
| **Reservation** | 날짜·인원·시간 선택 후 **매장 배치도에서 테이블 선택**, 동시 예약 충돌(409) 처리 |
| **My Page** | 프로필·사진 수정, 포인트 원장 내역 |
| **Help** | FAQ, 이용약관, 오시는 길 (카카오맵) |

## 💡 구현 포인트

- **인증:** 토큰은 httpOnly 쿠키라 JS에서 읽지 않습니다. 앱 시작 시 `/member/detail`로 세션을 확인합니다.
- **상태 관리:** 화면별 `slice.ts` + `selector.ts` (Redux Toolkit), 전역 로그인 상태는 Context(`useGlobals`).
- **실시간:** `useSocket` 훅 — 쿠키로 인증된 소켓이 내 주문 상태 변경만 수신합니다.
- **결제 흐름:** 결제위젯 → `/payment/success` → 서버 승인(`/payment/confirm`) → 주방 화면으로 전달.
- **개발 환경:** Vite proxy(`/api` → 백엔드)로 CORS 없이 개발, 배포 시 `VITE_API_URL`만 변경.
- **TypeScript 엄격 모드:** `erasableSyntaxOnly` 환경에 맞춰 enum 대신 `as const` 객체 + 유니온 타입 사용.

## 🚀 실행

```bash
cp .env.example .env     # VITE_API_URL=/api, VITE_PROXY_TARGET=http://localhost:3007
yarn install
yarn dev
```

## 📁 구조

```
src/
├── app/
│   ├── screens/        # homePage, menuPage, ordersPage, reservationPage, userPage, helpPage, paymentPage
│   │   └── */slice.ts, selector.ts
│   ├── components/     # headers, auth, productCard, pageBanner, kakaoMap, footer
│   ├── services/       # Member/Product/Order/Payment/Reservation Service (axios)
│   ├── hooks/          # useGlobals, useBasket, useSocket
│   └── context/        # ContextProvider
├── lib/                # config, types, enums, i18n, data, sweetAlert
└── css/
```
