import { quizzes } from './data/quizzes.js'

class FlashCard {
    constructor(question, answer) {
        this.card = document.createElement('div');
        this.card.className = 'card';

        const front = document.createElement('div');
        front.className = 'card-face front';

        const frontP = document.createElement('p');
        frontP.className = 'question';
        frontP.textContent = question;

        const back = document.createElement('div');
        back.className = 'card-face back';

        const backP = document.createElement('p');
        backP.className = 'answer';
        backP.textContent = answer;

        front.appendChild(frontP);
        back.appendChild(backP);

        this.card.appendChild(front);
        this.card.appendChild(back);

        this.card.addEventListener('click', () => {
            this.card.classList.toggle('flipped');
        });
    }
    render() {
        return this.card;
    }
}
let currentIndex = 0;
const container = document.querySelector('.card-container');
const arrowLeft = document.querySelector('.arrow-left');
const arrowRight = document.querySelector('.arrow-right');

document.addEventListener('DOMContentLoaded', () => {
    shuffle(quizzes);
    quizzes.push({ question: 'Finished🎉', answer: '🎉 Excellent work 🎉' })
    renderCard(currentIndex);
    arrowLeft.classList.add('hide');
});

arrowLeft.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        renderCard(currentIndex);
        arrowLeft.classList.remove('hide');
        arrowRight.classList.remove('hide');
    }
    if (currentIndex <= 0) {
        arrowLeft.classList.add('hide');
    }
});

arrowRight.addEventListener('click', () => {
    if (currentIndex < quizzes.length - 1) {
        currentIndex++;
        renderCard(currentIndex);
        arrowRight.classList.remove('hide');
        arrowLeft.classList.remove('hide');
    }
    if (currentIndex >= quizzes.length - 1) {
        arrowRight.classList.add('hide');
    }
});




function renderCard(index) {
    container.innerHTML = ''; // Clear previous card
    const cardData = quizzes[index];
    const card = new FlashCard(cardData.question, cardData.answer);
    container.appendChild(card.render());
}


function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}