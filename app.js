// Data - A-2/B-1 Level German Grammar Sentences (Präsens, Weak & Strong Verbs)
const flashcardsData = [
    // Original & Variations
    {
        task: "Ich (sehen) dich morgen.",
        translation: "Я увижу тебя завтра.",
        solution: "Ich sehe dich morgen."
    },
    {
        task: "Du (sehen) gut aus.",
        translation: "Ты хорошо выглядишь.",
        solution: "Du siehst gut aus." // sehen
    },
    {
        task: "Du (fahren) nach Berlin.",
        translation: "Ты едешь в Берлин.",
        solution: "Du fährst nach Berlin."
    },
    {
        task: "Er (fahren) mit dem Auto.",
        translation: "Он едет на машине.",
        solution: "Er fährt mit dem Auto." // fahren
    },
    {
        task: "Er (lesen) ein Buch.",
        translation: "Он читает книгу.",
        solution: "Er liest ein Buch."
    },
    {
        task: "Du (lesen) die Zeitung.",
        translation: "Ты читаешь газету.",
        solution: "Du liest die Zeitung." // lesen
    },
    {
        task: "Wir (essen) Pizza.",
        translation: "Мы едим пиццу.",
        solution: "Wir essen Pizza."
    },
    {
        task: "Er (essen) einen Apfel.",
        translation: "Он ест яблоко.",
        solution: "Er isst einen Apfel." // essen
    },
    {
        task: "Ihr (sprechen) Deutsch.",
        translation: "Вы говорите по-немецки.",
        solution: "Ihr sprecht Deutsch."
    },
    {
        task: "Du (sprechen) sehr leise.",
        translation: "Ты говоришь очень тихо.",
        solution: "Du sprichst sehr leise." // sprechen
    },
    {
        task: "Sie (helfen) mir oft.",
        translation: "Они мне часто помогают.",
        solution: "Sie helfen mir oft."
    },
    {
        task: "Der Zug (ankommen) um 8 Uhr.",
        translation: "Поезд прибывает в 8 часов.",
        solution: "Der Zug kommt um 8 Uhr an."
    },
    {
        task: "Du (nehmen) den Bus.",
        translation: "Ты садишься на автобус (берешь автобус).",
        solution: "Du nimmst den Bus."
    },
    {
        task: "Er (nehmen) die Tasche.",
        translation: "Он берет сумку.",
        solution: "Er nimmt die Tasche." // nehmen
    },
    {
        task: "Er (schlafen) lange.",
        translation: "Он долго спит.",
        solution: "Er schläft lange."
    },
    {
        task: "Die Kinder (schlafen) schon.",
        translation: "Дети уже спят.",
        solution: "Die Kinder schlafen schon." // schlafen
    },
    {
        task: "Ich (wissen) es nicht.",
        translation: "Я этого не знаю.",
        solution: "Ich weiß es nicht."
    },
    {
        task: "Du (laufen) schnell.",
        translation: "Ты бегаешь быстро.",
        solution: "Du läufst schnell."
    },
    {
        task: "Er (laufen) zur Schule.",
        translation: "Он бежит в школу.",
        solution: "Er läuft zur Schule." // laufen
    },
    {
        task: "Es (geben) heute Regen.",
        translation: "Сегодня будет дождь (дает дождь).",
        solution: "Es gibt heute Regen."
    },
    {
        task: "Er (geben) mir das Buch.",
        translation: "Он дает мне книгу.",
        solution: "Er gibt mir das Buch." // geben
    },
    {
        task: "Ihr (treffen) Freunde.",
        translation: "Вы встречаете друзей.",
        solution: "Ihr trefft Freunde."
    },
    {
        task: "Er (treffen) seine Tante.",
        translation: "Он встречает свою тетю.",
        solution: "Er trifft seine Tante." // treffen
    },
    {
        task: "Ich (mögen) Schokolade.",
        translation: "Я люблю шоколад (мне нравится).",
        solution: "Ich mag Schokolade."
    },
    {
        task: "Du (können) gut singen.",
        translation: "Ты умеешь хорошо петь.",
        solution: "Du kannst gut singen."
    },
    // New Verbs
    {
        task: "Ich (waschen) meine Hände.",
        translation: "Я мою руки.",
        solution: "Ich wasche meine Hände." // waschen
    },
    {
        task: "Du (waschen) das Auto.",
        translation: "Ты моешь машину.",
        solution: "Du wäschst das Auto." // waschen
    },
    {
        task: "Das Glas (fallen) auf den Boden.",
        translation: "Стакан падает на пол.",
        solution: "Das Glas fällt auf den Boden." // fallen
    },
    {
        task: "Du (tragen) eine brille.",
        translation: "Ты носишь очки.",
        solution: "Du trägst eine Brille." // tragen
    },
    {
        task: "Er (tragen) einen Koffer.",
        translation: "Он несет чемодан.",
        solution: "Er trägt einen Koffer." // tragen
    },
    {
        task: "Du (lassen) das Buch hier.",
        translation: "Ты оставляешь книгу здесь.",
        solution: "Du lässt das Buch hier." // lassen
    },
    {
        task: "Wir (lassen) das Fenster offen.",
        translation: "Мы оставляем окно открытым.",
        solution: "Wir lassen das Fenster offen." // lassen
    }
];

// State
let currentIndex = 0;
let isFlipped = false;
let cards = [...flashcardsData]; // Copy for shuffling

// DOM Elements
const card = document.getElementById('flashcard');
const taskText = document.getElementById('task-text');
const translationText = document.getElementById('translation-text');
const solutionText = document.getElementById('solution-text');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnShuffle = document.getElementById('btn-shuffle');

// Helper Functions
function updateUI() {
    const currentCard = cards[currentIndex];

    // Reset flip state silently if moving between cards
    if (isFlipped) {
        card.style.transition = 'none';
        card.classList.remove('is-flipped');
        isFlipped = false;
        // Trigger reflow to apply no-transition immediately
        void card.offsetWidth;
        card.style.transition = ''; // Restore transition
    }

    // Update Content
    taskText.textContent = currentCard.task;
    translationText.textContent = currentCard.translation;
    solutionText.textContent = currentCard.solution;

    // Update Progress
    const progressPercent = ((currentIndex + 1) / cards.length) * 100;
    progressBar.style.width = `${progressPercent}%`;
    progressText.textContent = `${currentIndex + 1} / ${cards.length}`;

    // Update Buttons
    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === cards.length - 1;

    // Opacity for disabled buttons
    btnPrev.style.opacity = currentIndex === 0 ? '0.5' : '1';
    btnNext.style.opacity = currentIndex === cards.length - 1 ? '0.5' : '1';
}

function flipCard() {
    isFlipped = !isFlipped;
    card.classList.toggle('is-flipped');
}

function nextCard() {
    if (currentIndex < cards.length - 1) {
        currentIndex++;
        updateUI();
    }
}

function prevCard() {
    if (currentIndex > 0) {
        currentIndex--;
        updateUI();
    }
}

function shuffleCards() {
    // Fisher-Yates Shuffle
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    // Reset to start
    currentIndex = 0;
    // Add a small animation/feedback could be here, but UI update is enough
    updateUI();
}

// Event Listeners
card.addEventListener('click', flipCard);
btnNext.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent card flip if clicking button area overlapping (though layout separates them)
    nextCard();
});
btnPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    prevCard();
});
btnShuffle.addEventListener('click', (e) => {
    e.stopPropagation();
    shuffleCards();
});

// Keyboard Navigation (Optional but nice)
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextCard();
    if (e.key === 'ArrowLeft') prevCard();
    if (e.key === ' ' || e.key === 'Enter') flipCard();
});

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(registration => {
                console.log('ServiceWorker registration successful with scope: ', registration.scope);
            })
            .catch(err => {
                console.log('ServiceWorker registration failed: ', err);
            });
    });
}

// Initialize
updateUI();
