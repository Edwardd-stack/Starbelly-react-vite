# 🍽️ Starbelly — React Frontend

**Customer web app for the Starbelly restaurant platform**

> 부산 센텀시티의 가상 레스토랑 **Starbelly**의 고객용 웹 앱입니다. 메뉴 주문, **토스페이먼츠 결제**, **실시간 주문 현황**, **테이블 예약**을 한 화면 흐름으로 제공합니다.
>
> The customer web app of **Starbelly**, a fictional restaurant in Busan: menu ordering, **Toss Payments**, **live order status** and **table reservations** in one flow.

**🔗 Live Demo:** [starbelly-web.vercel.app](https://starbelly-web.vercel.app) · **Backend + Admin:** [Starbelly-admin](https://github.com/Edwardd-stack/Starbelly-admin)

> 🧪 데모 계정: `qa_demo` / `qa12345` · 관리자 화면은 [Admin 데모](https://starbelly-api.onrender.com/admin) (`demo` / `demo1234`, 읽기 전용) · 결제는 토스페이먼츠 **테스트 모드** · 데모 데이터는 매일 초기화 · 무료 서버라 첫 접속 시 30~50초 걸릴 수 있습니다.<br/>
> Demo account `qa_demo` / `qa12345` · read-only [admin demo](https://starbelly-api.onrender.com/admin) `demo` / `demo1234` · Toss Payments **test mode** · demo data is reset daily · the free API may take 30–50 s to wake up.

## ⏱️ 30초 요약 · At a glance

- 🛒 **주문 → 💳 결제 → 🍳 주방 → ✅ 완료 → 🪙 포인트**까지 실제 서비스 흐름을 끝까지 구현
- ⚡ 주방에서 "조리 완료"를 누르면 고객 화면이 **새로고침 없이** 바뀝니다 (Socket.IO)
- 🪑 매장 배치도에서 테이블 선택, 동시에 같은 자리를 예약하면 서버가 차단 (409)
- 🌐 한국어 / English, 📱 모바일·태블릿 반응형, 🗺️ 카카오맵
- 👤 1인 개발 (기획 · 설계 · 백엔드 · 프론트엔드 · 테스트 · 배포)

**In English:** the full order → payment → kitchen → done → points flow; when the kitchen marks an order as ready, the customer screen updates **without a reload** (Socket.IO); two people booking the same table at the same time are stopped by the server (409); Korean / English UI, responsive layout and Kakao Map. Built solo, end to end.

---

| | |
| --- | --- |
| **Stack** | React 19 · TypeScript · Vite · Redux Toolkit · MUI · React Router v7 |
| **기타** | Toss Payments SDK · Socket.IO Client · i18next (한국어/English) · Kakao Map · Swiper |

## ✨ 화면 / 기능 · Screens

| 페이지 | 내용 |
| --- | --- |
| **Home** | 인기 메뉴 슬라이더, 신메뉴, 포인트 랭킹 (API 연동) |
| **Menu** | 카테고리 · 정렬(신메뉴/인기/조회/가격) · 검색 · 페이지네이션 |
| **Menu 상세** | 이미지 갤러리, 좋아요, 수량 선택, 같은 카테고리 추천 |
| **장바구니** | localStorage 유지, 무료 배달까지 남은 금액 표시 — 주문 시 **수량만 전송**, 금액은 서버 계산 |
| **Orders** | 결제 대기/조리 중/완료 탭, **토스 결제위젯**, 주방 완료 시 **실시간 갱신** + 포인트 알림 |
| **Favourites** | 하트를 누른 메뉴 모아보기, 하트를 해제하면 바로 목록에서 제거 — 비로그인 시 로그인 창을 띄우고 로그인 후 자동으로 찜 |
| **Reservation** | 날짜·인원·시간 선택 후 **매장 배치도에서 테이블 선택**, 동시 예약 충돌(409) 처리 |
| **My Page** | 프로필·사진 수정, 포인트 원장 내역 |
| **Help** | FAQ, 이용약관 |
| **Contact** | 카카오맵, 매장 정보·영업시간, 길찾기 |
| **Privacy** | 개인정보처리방침 (수집 항목·보유 기간·위탁 업체) |
| **반응형** | 햄버거 메뉴, 태블릿·모바일 레이아웃, 가로 스크롤 없음 |

## 💡 구현 포인트 · Implementation notes

- **인증:** 토큰은 httpOnly 쿠키라 JS에서 읽지 않습니다. 앱 시작 시 `/member/detail`로 세션을 확인합니다.
- **상태 관리:** 화면별 `slice.ts` + `selector.ts` (Redux Toolkit), 전역 로그인 상태는 Context(`useGlobals`).
- **실시간:** `useSocket` 훅 — 쿠키로 인증된 소켓이 내 주문 상태 변경만 수신합니다.
- **결제 흐름:** 결제위젯 → `/payment/success` → 서버 승인(`/payment/confirm`) → 주방 화면으로 전달.
- **개발·배포 환경:** 개발은 Vite proxy, 배포는 Vercel rewrites로 `/api`를 백엔드에 전달 → 프론트와 API가 **같은 도메인**이라 쿠키가 서드파티 쿠키 차단의 영향을 받지 않습니다.
- **다국어:** i18next, 한국어 화면은 Pretendard 폰트로 가독성 개선.
- **TypeScript 엄격 모드:** `erasableSyntaxOnly` 환경에 맞춰 enum 대신 `as const` 객체 + 유니온 타입 사용.

## 🚀 실행 · Run locally

```bash
cp .env.example .env     # VITE_API_URL=/api, VITE_PROXY_TARGET=http://localhost:3007
yarn install
yarn dev
```

## 📁 구조 · Structure

```
src/
├── app/
│   ├── screens/        # home, menu, orders, favourites, reservation, user, help, contact, privacy, payment
│   │   └── */slice.ts, selector.ts
│   ├── components/     # headers, auth, productCard, likeButton, pageBanner, kakaoMap, footer
│   ├── services/       # Member/Product/Order/Payment/Reservation Service (axios)
│   ├── hooks/          # useGlobals, useBasket, useLikes, useSocket
│   └── context/        # ContextProvider, LikeProvider
├── lib/                # config, types, enums, i18n, data, sweetAlert
└── css/
```

## 🔗 백엔드 · Backend

API · 관리자 페이지 · ER 다이어그램 · 테스트는 [Starbelly-admin](https://github.com/Edwardd-stack/Starbelly-admin) 저장소에 있습니다.<br/>
The API, admin panel, ER diagram and tests live in the [Starbelly-admin](https://github.com/Edwardd-stack/Starbelly-admin) repository.

---

<div align="center">

Made by **[Edwardd-stack](https://github.com/Edwardd-stack)** · 2026

</div>
