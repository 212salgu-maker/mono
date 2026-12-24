/* ────────────────────────────────────────────────
   여기만 고치면 됩니다.

   1) images 폴더에 사진을 넣고
   2) 아래 file 에 파일 이름을, name 에 카드 밑에 뜰 글을 적어 주세요.

   · 카드를 늘리려면 { ... }, 한 줄을 복사해서 붙여 넣기
   · 카드를 줄이려면 그 줄을 지우기
   · png, jpg, webp, gif, mp4, webm 모두 됩니다. (mp4는 소리 없이 자동 반복)
   · 파일이 아직 없으면 회색 자리 표시가 뜹니다.
   ──────────────────────────────────────────────── */

// 아바타 파일 1개당 추가 가능한 수 (숫자로 바꿔 주세요)
const HAIR_LIMIT  = "3";
const OUTFIT_LIMIT = "3";

const PORTFOLIO = {
  "성형": [
    { file: "sculpt-1.webp", name: "치지직 OOO님" },
    { file: "sculpt-2.webp", name: "치지직 OOO님" },
    { file: "sculpt-3.webp", name: "SOOP OOO님" },
  ],
  "페이셜": [
    { file: "facial-1.webp", name: "치지직 OOO님" },
    { file: "facial-2.webp", name: "치지직 OOO님" },
    { file: "facial-3.webp", name: "SOOP OOO님" },
  ],
  "개인작": [
    { file: "personal-1.webp", name: "개인작 1" },
    { file: "personal-2.webp", name: "개인작 2" },
    { file: "personal-3.webp", name: "개인작 3" },
  ],
  "말랑눈, 웃는눈": [
    { file: "eye-1.webp", name: "말랑눈" },
    { file: "eye-2.webp", name: "웃는눈" },
    { file: "eye-3.webp", name: "말랑눈" },
  ],
  "특수표정": [
    { file: "face-1.webp", name: "특수표정 1" },
    { file: "face-2.webp", name: "특수표정 2" },
    { file: "face-3.webp", name: "특수표정 3" },
  ],
  "눈썹 투과, 헤어 텍스쳐": "아래 TURN, HAIR 에서 고칩니다",   // 이 줄은 탭 순서만 정합니다
};

// 눈썹 투과: 모델을 조금씩 돌려 가며 찍은 사진을 01, 02, 03 ... 순서로 넣어 주세요.
const TURN = {
  folder: "brow",     // images/brow/01.webp, 02.webp ...
  ext: "webp",
  count: 21,          // 사진 장수
  start: 8,           // 처음에 보일 사진 번호
  loop: false,        // 한 바퀴(360도)를 다 찍었으면 true
};

// 헤어 텍스쳐: 같은 각도에서 찍은 전/후 사진
const HAIR = { before: "hair-before.webp", after: "hair-after.webp" };

// 지금 들어 있는 그림은 예시입니다. 내 사진으로 바꾼 뒤 false 로 바꾸면 "예시 그림" 표시가 사라집니다.
const SHOW_SAMPLE_NOTE = true;
