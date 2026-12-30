
/* 필요한 HTML 요소들을 찾아와요 */
const mainScreen = document.getElementById("mainScreen");
const resultScreen = document.getElementById("resultScreen");

const moodButtons = document.querySelectorAll(".mood-button");

const openDoorButton = document.getElementById("openDoorButton");
const againButton = document.getElementById("againButton");

const guideText = document.getElementById("guideText");

const selectedMood = document.getElementById("selectedMood");
const messageText = document.getElementById("messageText");
const luckyText = document.getElementById("luckyText");

/* 현재 선택한 기분을 기억해요 */
let currentMood = null;

/* 기분마다 다른 응원 문장을 준비해요 */
const messages = {

  happy: {
    name: "😄 행복한 하루!",
    words: [
      "지금처럼 환하게 웃어주세요! 당신의 미소는 정말 멋져요.",
      "행복한 마음을 마음껏 즐겨봐요! 오늘은 특별한 날이에요.",
      "당신의 밝은 에너지가 주변까지 환하게 만들어요!"
    ]
  },

  sad: {
    name: "😢 슬픈 하루",
    words: [
      "괜찮아요. 슬퍼해도 괜찮아요. 당신은 소중한 사람이에요.",
      "힘든 마음도 언젠가는 지나갈 거예요. 천천히 쉬어가요.",
      "오늘은 자신에게 조금 더 다정하게 대해주세요."
    ]
  },

  angry: {
    name: "😡 화나는 하루",
    words: [
      "잠깐 숨을 크게 쉬어봐요. 당신은 충분히 잘하고 있어요.",
      "화가 나는 마음도 소중해요. 잠시 쉬어가도 괜찮아요.",
      "천천히 마음을 정리해봐요. 분명 좋은 방법을 찾을 거예요."
    ]
  },

  tired: {
    name: "😴 피곤한 하루",
    words: [
      "오늘도 정말 수고했어요! 잠시 쉬어도 괜찮아요.",
      "모든 일을 완벽하게 할 필요는 없어요. 쉬는 것도 중요해요.",
      "당신은 이미 충분히 노력하고 있어요. 힘내요!"
    ]
  },

  worried: {
    name: "😟 걱정되는 하루",
    words: [
      "아직 일어나지 않은 일을 너무 걱정하지 말아요.",
      "작은 한 걸음부터 시작하면 분명 해낼 수 있어요!",
      "당신에게는 어려움을 이겨낼 힘이 있어요."
    ]
  },

  excited: {
    name: "🤩 신나는 하루!",
    words: [
      "멋져요! 그 신나는 에너지로 오늘을 마음껏 즐겨봐요!",
      "당신의 도전을 응원해요! 새로운 일에 도전해봐요!",
      "오늘은 멋진 일이 가득할 것 같은 날이에요!"
    ]
  }

};

/* 기분 버튼을 하나씩 살펴봐요 */
moodButtons.forEach(function(button) {

  /* 버튼을 눌렀을 때 실행해요 */
  button.addEventListener("click", function() {

    // 어떤 기분을 골랐는지 기억해요
    currentMood = button.dataset.mood;

    // 모든 버튼의 선택 표시를 지워요
    moodButtons.forEach(function(item) {
      item.classList.remove("selected");
    });

    // 내가 누른 버튼만 색깔을 바꿔요
    button.classList.add("selected");

    // 문 열기 버튼을 사용할 수 있게 해요
    openDoorButton.disabled = false;

    // 안내 문장을 바꿔요
    guideText.textContent =
      "좋아요! 이제 마법의 문을 열어보세요 ✨";

  });

});

/* 마법의 문을 눌렀을 때 */
openDoorButton.addEventListener("click", function() {

  // 기분을 고르지 않았다면 실행하지 않아요
  if (currentMood === null) {
    return;
  }

  // 선택한 기분의 응원 문장을 가져와요
  const moodData = messages[currentMood];

  // 여러 응원 문장 중 하나를 무작위로 골라요
  const randomIndex = Math.floor(
    Math.random() * moodData.words.length
  );

  const randomMessage = moodData.words[randomIndex];

  // 첫 번째 화면을 숨겨요
  mainScreen.classList.add("hidden");

  // 두 번째 화면을 보여줘요
  resultScreen.classList.remove("hidden");

  // 선택한 기분을 표시해요
  selectedMood.textContent = moodData.name;

  // 응원 문장을 표시해요
  messageText.textContent = randomMessage;

  // 오늘의 행운 별점을 무작위로 만들어요
  const luckyNumber = Math.floor(Math.random() * 5) + 1;

  luckyText.textContent =
    "⭐ 오늘의 행운 별: " + luckyNumber + "개! ⭐";

});

/* 다시 하기 버튼을 눌렀을 때 */
againButton.addEventListener("click", function() {

  // 두 번째 화면을 숨겨요
  resultScreen.classList.add("hidden");

  // 첫 번째 화면을 다시 보여줘요
  mainScreen.classList.remove("hidden");

  // 선택한 기분을 초기화해요
  currentMood = null;

  // 모든 버튼의 선택 표시를 지워요
  moodButtons.forEach(function(button) {
    button.classList.remove("selected");
  });

  // 문 열기 버튼을 다시 비활성화해요
  openDoorButton.disabled = true;

  // 안내 문장도 처음으로 되돌려요
  guideText.textContent =
    "먼저 오늘의 기분을 골라주세요.";

});
