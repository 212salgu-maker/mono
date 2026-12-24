/* ────────────────────────────────────────────────
   보유 아바타, 가격표, 신청 양식은 여기서 고칩니다.
   한 줄이 한 칸입니다. 줄을 복사하면 늘어나고, 지우면 줄어듭니다.
   ──────────────────────────────────────────────── */

// 보유 아바타: file 은 images 폴더 안의 사진, url 은 BOOTH 상품 주소
const AVATARS = [
  { name: "아바타 이름 1", file: "avatar-1.webp", url: "" },
  { name: "아바타 이름 2", file: "avatar-2.webp", url: "" },
  { name: "아바타 이름 3", file: "avatar-3.webp", url: "" },
  { name: "아바타 이름 4", file: "avatar-4.webp", url: "" },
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
