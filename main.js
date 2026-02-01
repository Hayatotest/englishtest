let currentWords = [];
let currentIndex = 0;
let score = 0;
let wrongList = []; // 間違えた問題を記録

// レベル別モード
function setLevel(start, end) {
    document.getElementById("start").value = start;
    document.getElementById("end").value = end;
}

function startTest() {
    const start = Number(document.getElementById("start").value);
    const end = Number(document.getElementById("end").value);

    currentWords = words.slice(start - 1, end);

    // 10問ランダム抽出
    currentWords = shuffle(currentWords).slice(0, 10);

    currentIndex = 0;
    score = 0;
    wrongList = [];

    showQuestion();
}

function showQuestion() {
    const quiz = document.getElementById("quiz");
    const w = currentWords[currentIndex];

    // 選択肢作成
    const choices = [w.meaning];
    while (choices.length < 4) {
        const rand = words[Math.floor(Math.random() * words.length)].meaning;
        if (!choices.includes(rand)) choices.push(rand);
    }
    choices.sort(() => Math.random() - 0.5);

    quiz.innerHTML = `
        <h2>第 ${currentIndex + 1} 問</h2>
        <h3>${w.word}</h3>
        ${choices
            .map(
                (c) =>
                    `<button class="choice-btn" onclick="checkAnswer('${c}')">${c}</button>`
            )
            .join("")}
    `;
}

function checkAnswer(answer) {
    const correct = currentWords[currentIndex].meaning;

    if (answer === correct) {
        score++;
    } else {
        wrongList.push({
            number: currentIndex + 1,
            word: currentWords[currentIndex].word,
            correct: correct,
            your: answer
        });
    }

    currentIndex++;

    if (currentIndex < 10) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const quiz = document.getElementById("quiz");
    const rate = Math.round((score / 10) * 100);

    let wrongHTML = "";
    if (wrongList.length === 0) {
        wrongHTML = "<p>全問正解！すごい！</p>";
    } else {
        wrongHTML = "<h3>間違えた問題</h3>";
        wrongList.forEach((w) => {
            wrongHTML += `
                <p>
                    <b>${w.number}問目：</b> ${w.word}<br>
                    正解：${w.correct}<br>
                    あなたの答え：${w.your}
                </p>
            `;
        });
    }

    quiz.innerHTML = `
        <h2>結果発表</h2>
        <p>正解数：${score} / 10</p>
        <p>正答率：${rate}%</p>
        ${wrongHTML}
        <button onclick="location.reload()">もう一度</button>
    `;
}

// 配列シャッフル
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}
// ===== 単語帳モード =====

let wbIndex = 0;       // 今見ている単語の番号
let wbWords = [];      // 単語帳に使う単語リスト
let meaningHidden = true; // 意味を隠すかどうか

function startWordbook() {
    const start = Number(document.getElementById("start").value);
    const end = Number(document.getElementById("end").value);

    wbWords = words.slice(start - 1, end);
    wbIndex = 0;
    meaningHidden = true;

    showWordbook();
}

function showWordbook() {
    const quiz = document.getElementById("quiz");
    const w = wbWords[wbIndex];

    quiz.innerHTML = `
        <h2>単語帳モード</h2>
        <p>${wbIndex + 1} / ${wbWords.length}</p>

        <h3>${w.word}</h3>

        <p id="meaning" style="font-size:20px; color:#555;">
            ${meaningHidden ? "（意味を表示するには下のボタン）" : w.meaning}
        </p>

        <button onclick="toggleMeaning()">意味を表示 / 非表示</button>
        <br><br>

        <button onclick="prevWord()">前へ</button>
        <button onclick="nextWord()">次へ</button>
        <button onclick="shuffleWordbook()">ランダム</button>
    `;
}

function toggleMeaning() {
    meaningHidden = !meaningHidden;
    showWordbook();
}

function nextWord() {
    if (wbIndex < wbWords.length - 1) {
        wbIndex++;
        meaningHidden = true;
        showWordbook();
    }
}

function prevWord() {
    if (wbIndex > 0) {
        wbIndex--;
        meaningHidden = true;
        showWordbook();
    }
}

function shuffleWordbook() {
    wbWords = shuffle(wbWords);
    wbIndex = 0;
    meaningHidden = true;
    showWordbook();
}