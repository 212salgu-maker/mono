/* ────────────────────────────────────────────────
   보유 아바타, 가격표, 신청 양식은 여기서 고칩니다.
   한 줄이 한 칸입니다. 줄을 복사하면 늘어나고, 지우면 줄어듭니다.
   ──────────────────────────────────────────────── */

// 보유 아바타: file 은 사진 파일 이름, url 은 BOOTH 상품 주소
// 사진은 BOOTH 상품 페이지의 대표 사진을 불러옵니다. 내 사진을 쓰려면 file 에 "airi.webp" 처럼 파일 이름을 적습니다.
const AVATARS = [
  { name: "Airi",       file: "https://booth.pximg.net/c/620x620/f420c992-4225-4ce0-b751-3a4acdceaab6/i/6082686/81021dbd-ca83-4c3b-8868-230e780b63a3_base_resized.jpg", url: "https://booth.pm/ko/items/6082686" },
  { name: "Mayo",       file: "https://booth.pximg.net/c/620x620/817e9a9a-020c-4fac-8b21-96f80d6e25cb/i/8122803/d9c776e9-d7e4-4f7c-a091-c777beecf3bb_base_resized.jpg", url: "https://booth.pm/ko/items/8122803" },
  { name: "Selestia",   file: "https://booth.pximg.net/c/620x620/8a7426aa-ba62-4ef0-9e7d-2c8ea96e7c9b/i/4035411/6f839883-1ab0-48fa-bfca-10c73ab7a33d_base_resized.jpg", url: "https://booth.pm/ko/items/4035411" },
  { name: "Shinano",    file: "https://booth.pximg.net/c/620x620/ed52788c-0b3b-4e38-9ded-1e5797daf0ef/i/6106863/07bd77df-a8ee-4244-8c4e-16cf7cb584bb_base_resized.jpg", url: "https://booth.pm/ko/items/6106863" },
  { name: "Sio",        file: "https://booth.pximg.net/c/620x620/817e9a9a-020c-4fac-8b21-96f80d6e25cb/i/5650156/b620a7e2-feae-4c1c-a9da-0364bec82400_base_resized.jpg", url: "https://booth.pm/ko/items/5650156" },
  { name: "Moe",        file: "https://booth.pximg.net/c/620x620/f420c992-4225-4ce0-b751-3a4acdceaab6/i/4667400/1641b18e-eb97-4cbe-85fd-0f04cd53b46a_base_resized.jpg", url: "https://booth.pm/ko/items/4667400" },
  { name: "Kikyo",      file: "https://booth.pximg.net/c/620x620/ed52788c-0b3b-4e38-9ded-1e5797daf0ef/i/3681787/2409bb9f-24f3-42dd-8ad6-89a0656f2166_base_resized.jpg", url: "https://booth.pm/ko/items/3681787" },
  { name: "Manuka",     file: "https://booth.pximg.net/c/620x620/8a7426aa-ba62-4ef0-9e7d-2c8ea96e7c9b/i/5058077/35e30ab7-eebc-4198-8de1-de878da1bae9_base_resized.jpg", url: "https://booth.pm/ko/items/5058077" },
  { name: "Ichise",     file: "https://booth.pximg.net/c/620x620/ec9d8797-e97d-4d27-8629-8d3982b7b981/i/3819580/a19f564f-bd6c-457f-b2e5-e90474f4cf2c_base_resized.jpg", url: "https://ikshop.booth.pm/items/3819580" },
  { name: "Rindo",      file: "https://booth.pximg.net/c/620x620/8a7426aa-ba62-4ef0-9e7d-2c8ea96e7c9b/i/3443188/0d655d88-23b0-4e23-a2ab-0e42244abd03_base_resized.jpg", url: "https://booth.pm/ko/items/3443188" },
  { name: "Leefa",      file: "https://booth.pximg.net/c/620x620/a724e93d-5634-41cf-ac1f-8f8985536a5a/i/3659436/975cd340-c669-4298-906d-172b9b5b097a_base_resized.jpg", url: "https://hyuuganatu.booth.pm/items/3659436" },
  { name: "Fonmy",      file: "https://booth.pximg.net/c/620x620/f1182160-0f08-4dc6-aaa9-a5f6ccc1b78e/i/3754944/a8e62c2a-73ad-4a64-8b92-7f963c22a4cc_base_resized.jpg", url: "https://kaerimichi.booth.pm/items/3754944" },
  { name: "Anri",       file: "https://booth.pximg.net/9dd190c0-6ce8-4b74-9a14-bd48da37473d/i/3203894/70f7faa1-d1b0-407a-8faa-36c57bb776cf.png", url: "", note: "판매 페이지 없음" },
  { name: "Anon",       file: "https://booth.pximg.net/c/620x620/14387c17-7baa-40da-a7a0-96b004d72619/i/3564947/0f02c1aa-bff9-4022-b1c2-18533267a93f_base_resized.jpg", url: "https://nagatorokoyori.booth.pm/items/3564947" },
  { name: "Chune only", file: "https://booth.pximg.net/c/620x620/ef40f496-b7db-4dc9-9e06-1127a645a568/i/5335595/b4cc7c12-db6b-44e1-adce-2d659fa3eb94_base_resized.jpg", url: "https://sisters.booth.pm/items/5335595" },
];

/* 가격표
   price : 가격 (숫자만)
   count : true 면 개수를 고를 수 있음
   note  : 이름 밑에 작게 뜨는 설명
   base  : true 면 같은 묶음에서 뭔가 고를 때 자동으로 포함 (기본 작업비)
   times : 전체 금액에 곱하기 (빠른 마감) */
const MENU = [
  { title: "성형, 페이셜", items: [
    { name: "목소리 오마카세", price: 100000 },
    { name: "성형",           price: 120000 },
    { name: "페이셜",         price: 200000 },
    { name: "귀 연동",        price: 20000 },
    { name: "뽀잉눈",         price: 30000 },
    { name: "웃감눈",         price: 30000 },
    { name: "추가 표정",      price: 10000, count: true },
    { name: "속눈썹 투과",    price: 10000 },
  ]},
  { title: "VSF", note: "모든 작업 릴툰", items: [
    { name: "기본 작업비",   price: 50000, base: true, note: "실시간 그림자, 콜라이더 포함" },
    { name: "전용 헤어",     price: 10000, count: true },
    { name: "비전용 헤어",   price: 15000, count: true },
    { name: "전용 의상",     price: 15000, count: true },
    { name: "비전용 의상",   price: 25000, count: true },
    { name: "악세사리",      price: 4000,  count: true },
    { name: "추가 온오프",   price: 2000,  count: true },
  ]},
  { title: "멜리고", note: "모든 작업 포타툰, 매지카, 기본 온오프 1회 포함", items: [
    { name: "기본 작업비",   price: 90000, base: true, note: "포타툰 + 매지카 콜라이더 셋팅 포함" },
    { name: "전용 헤어",     price: 23000, count: true },
    { name: "비전용 헤어",   price: 28000, count: true },
    { name: "전용 의상",     price: 35000, count: true },
    { name: "비전용 의상",   price: 45000, count: true },
    { name: "악세사리",      price: 10000, count: true },
    { name: "추가 온오프",   price: 2000,  count: true },
  ]},
  { title: "텍스쳐", items: [
    { name: "브릿지",            price: 3000,  count: true },
    { name: "단색",              price: 5000,  count: true },
    { name: "투톤 그라데이션",   price: 8000,  count: true },
    { name: "의상",              price: 10000, count: true },
  ]},
  { title: "추가 옵션", items: [
    { name: "빠른 마감",           times: 2 },
    { name: "유니티 패키지",       price: 50000 },
    { name: "포트폴리오 비공개",   price: 50000 },
  ]},
];

/* 신청 양식
   type : text(한 줄) / long(여러 줄) / date(날짜) / pick(고르기) / avatar(보유 아바타에서 고르기)
   must : true 면 꼭 적어야 복사됨 */
const FORM = [
  { name: "닉네임",               type: "text",   must: true, hint: "치지직 OOO" },
  { name: "연락처",               type: "text",   must: true, hint: "디스코드 또는 X" },
  { name: "사용할 아바타",        type: "avatar", must: true },
  { name: "Face ID 되는 아이폰",  type: "pick",   options: ["있음", "없음", "페이셜 작업 안 함"] },
  { name: "파츠, 참고 자료 링크", type: "long",   hint: "사용할 파츠의 BOOTH 링크, 원화나 레퍼런스" },
  { name: "요청 사항",            type: "long",   hint: "원하는 인상, 표정, 희망 마감일 등" },
];
