import { quizzes } from './data/quizzes.js'

let currentIndex = 0;
let quizzesCopy = [];
const card = document.querySelector('.card');
const arrowLeft = document.querySelector('.arrow-left');
const arrowRight = document.querySelector('.arrow-right');
const refreshIcon = document.querySelector('.refresh');
const questionEl = document.querySelector('.question');
const answerEl = document.querySelector('.answer');

document.addEventListener('DOMContentLoaded', () => {
    restart();
});

card.addEventListener('click', () => {
    card.classList.toggle('flipped');
});

refreshIcon.addEventListener('click', () => {
    if (refreshIcon.classList.contains('hide')) return

    refreshIcon.classList.add('hide');

    setTimeout(() => {
        refreshIcon.classList.remove('hide');
    }, 2000);

    restart();
});
arrowLeft.addEventListener('click', () => {
    card.classList.remove('flipped');
    if (currentIndex > 0) {
        currentIndex--;
        changeQuestion(currentIndex);
        arrowLeft.classList.remove('hide');
        arrowRight.classList.remove('hide');
    }
    if (currentIndex <= 0) {
        arrowLeft.classList.add('hide');
    }
});

arrowRight.addEventListener('click', () => {
    card.classList.remove('flipped');
    if (currentIndex < quizzesCopy.length - 1) {
        currentIndex++;
        changeQuestion(currentIndex);
        arrowRight.classList.remove('hide');
        arrowLeft.classList.remove('hide');
    }
    if (currentIndex >= quizzesCopy.length - 1) {
        arrowRight.classList.add('hide');
    }
});
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function changeQuestion(index) {
    questionEl.textContent = quizzesCopy[index].question;
    answerEl.textContent = quizzesCopy[index].answer;
}


function restart() {
    quizzesCopy = [...quizzes];
    shuffle(quizzesCopy);
    quizzesCopy.push({ question: 'Finished🎉', answer: '🎉 Excellent work 🎉' })
    changeQuestion(0);
    arrowLeft.classList.add('hide');
}
