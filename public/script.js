const stepsData = [
    {
        type: 'step',
        title: 'Voter Registration',
        icon: '📝',
        bullets: [
            'Verify eligibility (age, citizenship)',
            'Provide valid identity documents',
            'Submit form online or in-person',
            'Receive Voter ID card'
        ]
    },
    {
        type: 'step',
        title: 'Candidate Nomination',
        icon: '👤',
        bullets: [
            'Filing nomination papers',
            'Security deposit submission',
            'Scrutiny of applications',
            'Final list of contestants released'
        ]
    },
    {
        type: 'step',
        title: 'Campaigning',
        icon: '📢',
        bullets: [
            'Public rallies and speeches',
            'Releasing party manifestos',
            'Door-to-door awareness',
            'Strict adherence to code of conduct'
        ]
    },
    {
        type: 'step',
        title: 'Voting Process',
        icon: '🗳️',
        bullets: [
            'Identity verification at polling station',
            'Applying indelible ink to finger',
            'Casting vote on EVM or ballot',
            'VVPAT slip verification'
        ]
    },
    {
        type: 'step',
        title: 'Counting & Results',
        icon: '📈',
        bullets: [
            'Secure storage of voting units',
            'Systematic counting of votes',
            'Verification of totals',
            'Official declaration of winner'
        ]
    }
];

const quizData = [
    {
        question: "What is the first step in the voting process at a polling station?",
        options: ["Casting the vote", "Identity verification", "Checking VVPAT slip", "Applying ink"],
        correct: 1
    },
    {
        question: "Which step involves releasing party manifestos?",
        options: ["Nomination", "Registration", "Campaigning", "Counting"],
        correct: 2
    },
    {
        question: "Who is responsible for the official declaration of a winner?",
        options: ["The media", "Political parties", "Voters", "Election authorities during Counting"],
        correct: 3
    }
];

let currentState = 'start'; // 'start', 'step', 'quiz', 'final'
let currentStepIndex = 0;
let currentQuizIndex = 0;
let score = 0;

const cardInner = document.getElementById('card-inner');
const progressContainer = document.getElementById('progress-container');
const stepCount = document.getElementById('step-count');
const progressBarFill = document.getElementById('progress-bar-fill');

function transition(renderFn) {
    cardInner.classList.add('fade-out');
    setTimeout(() => {
        renderFn();
        cardInner.classList.remove('fade-out');
        cardInner.classList.add('fade-in');
        setTimeout(() => cardInner.classList.remove('fade-in'), 500);
    }, 400);
}

function renderStart() {
    progressContainer.classList.add('hidden');
    cardInner.innerHTML = `
        <div class="icon-box">🗳️</div>
        <h1>ElectoLearn</h1>
        <p style="text-align: center; color: var(--text-muted); margin-bottom: 32px;">
            A simple, guided journey through the election process.
        </p>
        <button class="btn" onclick="startJourney()">Begin Journey</button>
    `;
}

function renderStep() {
    const step = stepsData[currentStepIndex];
    progressContainer.classList.remove('hidden');
    stepCount.innerText = `Step ${currentStepIndex + 1} of 5`;
    progressBarFill.style.width = `${((currentStepIndex + 1) / 5) * 100}%`;

    cardInner.innerHTML = `
        <div class="icon-box">${step.icon}</div>
        <h2>${step.title}</h2>
        <ul class="bullet-list">
            ${step.bullets.map(b => `<li>${b}</li>`).join('')}
        </ul>
        <button class="btn" onclick="nextStep()">Continue</button>
    `;
}

function renderQuiz() {
    const q = quizData[currentQuizIndex];
    progressContainer.classList.add('hidden');
    
    cardInner.innerHTML = `
        <p style="font-weight: 600; color: var(--primary); margin-bottom: 8px;">Question ${currentQuizIndex + 1} of 3</p>
        <h2 style="font-size: 1.25rem;">${q.question}</h2>
        <div class="quiz-options">
            ${q.options.map((opt, i) => `
                <button class="btn option-btn" onclick="checkAnswer(${i})">${opt}</button>
            `).join('')}
        </div>
        <div id="feedback" class="feedback"></div>
    `;
}

function renderFinal() {
    progressContainer.classList.add('hidden');
    cardInner.innerHTML = `
        <h2 style="text-align: center;">You completed the Election Journey</h2>
        <div class="score-display">${score}/3</div>
        <div style="margin-bottom: 24px;">
            <p style="font-weight: 600; margin-bottom: 12px;">Recap of your journey:</p>
            ${stepsData.map((s, i) => `
                <div class="recap-item">${i+1}. ${s.title}</div>
            `).join('')}
        </div>
        <button class="btn" onclick="restart()">Restart Journey</button>
    `;
}

window.startJourney = () => {
    currentState = 'step';
    currentStepIndex = 0;
    transition(renderStep);
};

window.nextStep = () => {
    if (currentStepIndex < stepsData.length - 1) {
        currentStepIndex++;
        transition(renderStep);
    } else {
        currentState = 'quiz';
        currentQuizIndex = 0;
        score = 0;
        transition(renderQuiz);
    }
};

window.checkAnswer = (index) => {
    const q = quizData[currentQuizIndex];
    const buttons = document.querySelectorAll('.option-btn');
    const feedback = document.getElementById('feedback');

    buttons.forEach(btn => btn.disabled = true);

    if (index === q.correct) {
        buttons[index].classList.add('correct');
        feedback.innerText = "Correct! ✨";
        feedback.style.color = "var(--success)";
        score++;
    } else {
        buttons[index].classList.add('incorrect');
        buttons[q.correct].classList.add('correct');
        feedback.innerText = "Oops! Not quite.";
        feedback.style.color = "var(--error)";
    }

    setTimeout(() => {
        if (currentQuizIndex < quizData.length - 1) {
            currentQuizIndex++;
            transition(renderQuiz);
        } else {
            currentState = 'final';
            transition(renderFinal);
        }
    }, 1500);
};

window.restart = () => {
    currentState = 'start';
    transition(renderStart);
};

// Initial render
renderStart();
