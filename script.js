const Steps = document.querySelectorAll('.question-step');

const NextButton = document.querySelector('#next-button');
const SubmitButton = document.querySelector('#quiz-form button[type="submit"]');  

const TitleCard = document.getElementById('title-card');
const StartButton = document.getElementById('start-button');
const QuizCard = document.getElementById('quiz-card');

if (StartButton && TitleCard && QuizCard) {
    StartButton.addEventListener('click', () => {
        TitleCard.hidden = true;
        QuizCard.hidden = false;
        index = 0;
        render(index);
    });
}

if (TitleCard && QuizCard) {
    QuizCard.hidden = true;
    TitleCard.hidden = false;
}

function render(index) {
  Steps.forEach((el, idx) => {
    el.hidden = idx !== index;
  });
  if (NextButton) {
    NextButton.hidden = index === Steps.length - 1;
  }
  if (SubmitButton) {
    SubmitButton.hidden = index !== Steps.length - 1;
  }
}

let Index = 0;
render(Index);

function nextStep() {
    if (Index + 1 < Steps.length) {
        Index++;
        render(Index);                               
    }}

    if (NextButton) {
        NextButton.addEventListener('click', () => {
            nextStep();
        });
    }

const quizForm = document.getElementById('quiz-form');
quizForm.addEventListener('submit', (event) => {
    document.body.classList.add('result-active');
  event.preventDefault();
  const Scores = {
    bear: 0,
    butterfly: 0,
    cat: 0,
    whale: 0,
    duck: 0
  };
  const checked = document.querySelectorAll('input[type="radio"]:checked');
  checked.forEach(input => {
    if (Scores[input.value] !== undefined) {
        Scores[input.value]++;
    }
  });

  const Counts = Object.values(Scores);
  const MaxCount = Math.max(...Counts);
  const ResultKeys = Object.keys(Scores).filter(key => Scores[key] === MaxCount);
  const Result = ResultKeys[0];

  const badgeEl = document.getElementById('result-image');
  badgeEl.src = `images/${Result}.png`;
  badgeEl.alt = Result;
  document.getElementById('quiz-card').hidden = true;
  document.getElementById('result-box').hidden = false;
});

const RestartButton = document.getElementById('restart-button');
RestartButton.addEventListener('click', () => {
  quizForm.reset();
  Index = 0;
  render(Index);
  document.getElementById('result-box').hidden = true;
  document.getElementById('quiz-card').hidden = false;
  document.body.classList.remove('result-active');
});


