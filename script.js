// 質問と結果のデータを定義します
const quizData = [
    {
        question: "あなたは大人数のパーティーと、少人数の集まり、どちらを好みますか？",
        answers: [
            { text: "大人数のパーティー", score: 10 },
            { text: "少人数の集まり", score: 0 }
        ]
    },
    {
        question: "何か決断をする際、直感と論理、どちらを重視しますか？",
        answers: [
            { text: "直感", score: 10 },
            { text: "論理", score: 0 }
        ]
    },
    {
        question: "あなたは新しい環境や変化に対して、柔軟に対応できるタイプですか？",
        answers: [
            { text: "はい", score: 10 },
            { text: "いいえ", score: 0 }
        ]
    },
    {
        question: "あなたは他人からの批判や否定的なフィードバックに敏感に反応しますか？",
        answers: [
            { text: "はい", score: 0 },
            { text: "いいえ", score: 10 }
        ]
    },
    {
        question: "あなたは物事を計画的に進めるのが得意ですか？",
        answers: [
            { text: "はい", score: 0 },
            { text: "いいえ", score: 10 }
        ]
    },
    {
        question: "友人と過ごす週末、あなたはどんな過ごし方をしたいですか？",
        answers: [
            { text: "サプライズや新しいアクティビティを計画する", score: 10 },
            { text: "お気に入りの場所でゆっくり過ごす", score: 0 }
        ]
    },
    {
        question: "あなたは困難な問題に直面したとき、どのように解決しようとしますか？",
        answers: [
            { text: "まず冷静に情報を集めて分析する", score: 0 },
            { text: "直感で大胆な一歩を踏み出す", score: 10 }
        ]
    },
    {
        question: "あなたは人前で自分の意見をはっきりと主張できますか？",
        answers: [
            { text: "はい", score: 10 },
            { text: "いいえ", score: 0 }
        ]
    },
    {
        question: "あなたはチームで働くとき、どのような役割を担うことが多いですか？",
        answers: [
            { text: "計画を立てて、チームをまとめるリーダー", score: 0 },
            { text: "新しいアイデアを出して、チームを活気づけるムードメーカー", score: 10 }
        ]
    },
    {
        question: "あなたは新しい人と出会うのが好きですか？",
        answers: [
            { text: "はい", score: 10 },
            { text: "いいえ", score: 0 }
        ]
    },
    {
        question: "あなたは日常生活で、細かなルールや指示を気にしますか？",
        answers: [
            { text: "はい", score: 0 },
            { text: "いいえ", score: 10 }
        ]
    },
    {
        question: "新しい趣味やスキルを学ぶとき、あなたはどのようにはじめますか？",
        answers: [
            { text: "まずは本や動画で基礎知識をしっかり学ぶ", score: 0 },
            { text: "とりあえずやってみて、試行錯誤しながら覚える", score: 10 }
        ]
    },
    {
        question: "あなたの休日の過ごし方で、最も当てはまるものは？",
        answers: [
            { text: "家で映画を見たり、本を読んだりして過ごす", score: 0 },
            { text: "アウトドアや旅行に出かける", score: 10 }
        ]
    },
    {
        question: "あなたは友人の悩みに耳を傾けるとき、何を重視しますか？",
        answers: [
            { text: "具体的な解決策を提案すること", score: 0 },
            { text: "共感して、気持ちに寄り添うこと", score: 10 }
        ]
    },
    {
        question: "あなたはリスクを冒してでも、大きなリターンを狙いたいタイプですか？",
        answers: [
            { text: "はい", score: 10 },
            { text: "いいえ", score: 0 }
        ]
    }
];

const results = [
    {
        scoreRange: [120, 150],
        title: "あなたは挑戦者タイプです！",
        description: "あなたは未知の世界を恐れず、常に新しい可能性を追い求めるパイオニアです。大胆な決断力と、失敗を恐れない強い精神を持っています。"
    },
    {
        scoreRange: [80, 110],
        title: "あなたは探求者タイプです。",
        description: "あなたは物事の真理を探究するのが得意な、思慮深い人です。静かに集中できる環境を好み、深い洞察力で物事を解決に導きます。"
    },
    {
        scoreRange: [40, 70],
        title: "あなたは調和を重んじるタイプです。",
        description: "あなたは周囲の人々との調和を大切にし、共感力に優れています。チームの潤滑油となり、人々の心を結びつけることができます。"
    },
    {
        scoreRange: [0, 30],
        title: "あなたは堅実な計画者タイプです。",
        description: "あなたは物事を計画的に、かつ着実に進めるのが得意です。安定を好み、責任感と論理的な思考で、周囲から厚い信頼を得ています。"
    }
];

let currentQuestionIndex = 0;
let totalScore = 0;

const startButton = document.getElementById('start-button');
const quizArea = document.getElementById('quiz-area');
const startArea = document.getElementById('start-area');
const questionBox = document.getElementById('question-box');
const answersBox = document.getElementById('answers-box');
const resultArea = document.getElementById('result-area');
const resultTitle = document.getElementById('result-title');
const resultDescription = document.getElementById('result-description');
const restartButton = document.getElementById('restart-button');

// イベントリスナーの設定
startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', startQuiz);

function startQuiz() {
    currentQuestionIndex = 0;
    totalScore = 0;
    startArea.style.display = 'none';
    resultArea.style.display = 'none';
    quizArea.style.display = 'block';
    showQuestion();
}

function showQuestion() {
    if (currentQuestionIndex < quizData.length) {
        const currentQuestion = quizData[currentQuestionIndex];
        questionBox.textContent = `${currentQuestionIndex + 1}問目: ${currentQuestion.question}`;
        answersBox.innerHTML = '';
        
        currentQuestion.answers.forEach(answer => {
            const button = document.createElement('button');
            button.textContent = answer.text;
            button.classList.add('answer-button');
            button.addEventListener('click', () => selectAnswer(answer.score));
            answersBox.appendChild(button);
        });
    } else {
        showResult();
    }
}

function selectAnswer(score) {
    totalScore += score;
    currentQuestionIndex++;
    showQuestion();
}

function showResult() {
    quizArea.style.display = 'none';
    resultArea.style.display = 'block';

    const finalResult = results.find(result => {
        return totalScore >= result.scoreRange[0] && totalScore <= result.scoreRange[1];
    });

    if (finalResult) {
        resultTitle.textContent = finalResult.title;
        resultDescription.textContent = finalResult.description;
    } else {
        resultTitle.textContent = "結果が見つかりませんでした。";
        resultDescription.textContent = "もう一度お試しください。";
    }
}