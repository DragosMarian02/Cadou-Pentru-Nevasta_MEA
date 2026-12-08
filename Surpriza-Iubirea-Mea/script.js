// Schimbă data cu data voastră reală: YYYY-MM-DDTHH:MM:SS
const relationshipStart = "2026-10-02T00:14:00";

const reasons = [
"Pentru zâmbetul tău.","Pentru felul în care mă faci să mă simt.","Pentru că îmi faci zilele mai frumoase.","Pentru vocea ta.","Pentru râsul tău.","Pentru felul în care îmi vorbești.","Pentru că pot fi eu însumi lângă tine.","Pentru că mă faci să zâmbesc fără motiv.","Pentru ochii tăi căprui.","Pentru felul tău de a fi.","Pentru toate momentele noastre.","Pentru că îmi ești aproape.","Pentru că mă asculți.","Pentru că mă înțelegi.","Pentru că mă faci să mă simt iubit.","Pentru mesajele tale.","Pentru grija pe care mi-o porți.","Pentru sinceritatea ta.","Pentru energia ta.","Pentru că ești tu.","Pentru felul în care râzi.","Pentru că îmi faci dorul mai ușor.","Pentru toate amintirile frumoase.","Pentru că mă inspiri.","Pentru că îmi dai motive să fiu mai bun.","Pentru îmbrățișările tale.","Pentru felul în care mă privești.","Pentru că mă surprinzi.","Pentru răbdarea ta.","Pentru că îmi faci inima fericită.","Pentru micile tale gesturi.","Pentru felul în care îți pasă.","Pentru că pot vorbi cu tine despre orice.","Pentru că mă faci să mă simt special.","Pentru personalitatea ta.","Pentru bunătatea ta.","Pentru că îmi luminezi ziua.","Pentru toate glumele noastre.","Pentru că mă accepți.","Pentru felul în care mă alini.","Pentru că îmi place să visez alături de tine.","Pentru că ești una dintre cele mai frumoase părți ale vieții mele.","Pentru că îmi place să te descopăr în fiecare zi.","Pentru că îmi faci lumea mai caldă.","Pentru că îmi dai liniște.","Pentru felul în care îmi spui că mă iubești.","Pentru că îmi faci dor de tine chiar și după ce vorbim.","Pentru că fiecare conversație cu tine contează.","Pentru că ai un loc al tău în inima mea.","Pentru că mă faci să cred în noi.","Pentru că îmi place să te aleg în fiecare zi.","Pentru curajul tău.","Pentru ambiția ta.","Pentru felul în care vezi lumea.","Pentru că îmi dai speranță.","Pentru că îmi place să te fac fericită.","Pentru toate lucrurile mici care te fac unică.","Pentru că îmi place să-ți aud vocea.","Pentru că îmi place să-ți povestesc lucruri.","Pentru că mă faci să uit de o zi grea.","Pentru că îmi ești dorită în fiecare plan de viitor.","Pentru că ai devenit omul meu preferat.","Pentru felul în care îți strălucesc ochii.","Pentru că îmi place să râdem împreună.","Pentru că îmi faci sufletul să zâmbească.","Pentru că mă motivezi.","Pentru că ești atentă la detalii.","Pentru că îmi place să am grijă de tine.","Pentru că îmi place să te ascult.","Pentru că fiecare amintire cu tine e importantă.","Pentru că mă faci să mă simt norocos.","Pentru că îmi place să-ți spun tot ce am pe suflet.","Pentru că îmi dai un motiv în plus să zâmbesc.","Pentru că îmi place felul tău de a iubi.","Pentru că îmi place să fac planuri cu tine.","Pentru că îmi place să te văd fericită.","Pentru că îmi faci inima să bată mai tare.","Pentru că îmi place să-ți fiu alături.","Pentru că ești frumoasă în felul tău.","Pentru că îmi place să te alint.","Pentru că îmi place să-ți spun cât însemni pentru mine.","Pentru că îmi dai clipe pe care nu le uit.","Pentru că îmi place să construim ceva împreună.","Pentru că mă faci să mă simt acasă.","Pentru că îmi place chiar și când suntem prostuți împreună.","Pentru că îmi faci zilele obișnuite speciale.","Pentru că ești importantă pentru mine.","Pentru că îmi place să te aleg, nu doar să te am.","Pentru că mă faci să cred în iubire.","Pentru că ai un suflet frumos.","Pentru că îmi place să te văd zâmbind.","Pentru că îmi dai amintiri pe care le voi păstra.","Pentru că îmi place să fiu omul tău.","Pentru că îmi place să-ți fiu sprijin.","Pentru că lângă tine timpul trece altfel.","Pentru că îmi faci dor de viitorul nostru.","Pentru că ești o parte importantă din povestea mea.","Pentru că nu trebuie să fii perfectă ca să fii minunată.","Pentru că ești Prințesaaaa Meaaaa.","Pentru că te iubesc. Pur și simplu."
];

const $ = (id) => document.getElementById(id);

const heartButton = $("heartButton");
const intro = $("intro");
const surprise = $("surprise");
const content = $("content");
const burstArea = $("burstArea");
const continueButton = $("continueButton");
const reasonsList = $("reasonsList");
const timerElement = $("relationshipTimer");
const musicButton = $("musicButton");
const backgroundMusic = $("backgroundMusic");

reasons.forEach(reason => {
    const li = document.createElement("li");
    li.textContent = reason;
    reasonsList.appendChild(li);
});

function createBurst() {
    const symbols = ["♥", "♡", "Te iubesc", "♥", "Te iubesc", "♡"];

    for (let i = 0; i < 65; i++) {
        const item = document.createElement("span");
        item.className = "burst-item";
        item.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        const angle = Math.random() * Math.PI * 2;
        const distance = 100 + Math.random() * 260;

        item.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
        item.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
        item.style.setProperty("--size", `${14 + Math.random() * 15}px`);
        item.style.setProperty("--rotation", `${Math.random() * 50 - 25}deg`);
        item.style.animationDelay = `${Math.random() * 0.45}s`;

        burstArea.appendChild(item);
        item.addEventListener("animationend", () => item.remove());
    }
}

let surpriseStarted = false;

heartButton.addEventListener("click", () => {
    if (surpriseStarted) return;

    surpriseStarted = true;
    intro.classList.add("hidden");
    surprise.classList.remove("hidden");
    createBurst();
});

continueButton.addEventListener("click", () => {
    surprise.classList.add("hidden");
    content.classList.remove("hidden");
    content.scrollIntoView({ behavior: "smooth" });

    setTimeout(() => {
        $("loveQuestionPage").classList.remove("hidden");
        $("loveQuestionPage").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 450);
});

function updateTimer() {
    const start = new Date(relationshipStart);

    if (Number.isNaN(start.getTime())) {
        timerElement.textContent = "Verifică data din script.js";
        return;
    }

    const diff = Date.now() - start.getTime();

    if (diff < 0) {
        timerElement.textContent = "Data introdusă este în viitor.";
        return;
    }

    const seconds = Math.floor(diff / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor(seconds % 86400 / 3600);
    const minutes = Math.floor(seconds % 3600 / 60);
    const secs = seconds % 60;

    timerElement.textContent =
        `${days} zile • ${hours} ore • ${minutes} minute • ${secs} secunde`;
}

updateTimer();
setInterval(updateTimer, 1000);

musicButton.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        try {
            await backgroundMusic.play();
            musicButton.textContent = "♫ Oprește muzica";
            musicButton.setAttribute("aria-pressed", "true");
        } catch (error) {
            musicButton.textContent = "Nu s-a putut porni muzica";
            console.error(error);
        }
    } else {
        backgroundMusic.pause();
        musicButton.textContent = "♫ Pornește muzica";
        musicButton.setAttribute("aria-pressed", "false");
    }
});

// Întrebare -> DA -> mesaj -> quiz -> jocuri.
const loveQuestionPage = $("loveQuestionPage");
const loveAcceptedPage = $("loveAcceptedPage");
const quizPage = $("quizPage");

const yesLoveBtn = $("yesLoveBtn");
const noLoveBtn = $("noLoveBtn");
const startQuizBtn = $("startQuizBtn");

function moveNoButton() {
    const w = noLoveBtn.offsetWidth;
    const h = noLoveBtn.offsetHeight;

    noLoveBtn.style.position = "fixed";
    noLoveBtn.style.left =
        `${Math.max(10, Math.random() * (window.innerWidth - w - 20))}px`;
    noLoveBtn.style.top =
        `${Math.max(10, Math.random() * (window.innerHeight - h - 20))}px`;
}

noLoveBtn.addEventListener("mouseenter", moveNoButton);

noLoveBtn.addEventListener("touchstart", e => {
    e.preventDefault();
    moveNoButton();
}, { passive: false });

yesLoveBtn.addEventListener("click", () => {
    loveQuestionPage.classList.add("hidden");
    loveAcceptedPage.classList.remove("hidden");

    noLoveBtn.style.position = "relative";
    noLoveBtn.style.left = "";
    noLoveBtn.style.top = "";

    createBurst();
    loveAcceptedPage.scrollIntoView({ behavior: "smooth" });
});

// Quizul principal.
const quizQuestions = [
    {
        question: "Ce îmi place cel mai mult la tine?",
        answers: ["Zâmbetul tău", "Ochii tăi", "Felul tău de a fi", "Totul la tine ❤️"],
        correct: 3
    },
    {
        question: "Ce aș alege să facem împreună?",
        answers: ["Să ne uităm la un film", "Să ne plimbăm", "Să stăm și să vorbim ore întregi"],
        correct: 2
    },
    {
        question: "Ce este cel mai important pentru mine?",
        answers: ["Banii", "Jocurile", "Noi doi ❤️", "Telefonul"],
        correct: 2
    },
    {
        question: "Cum aș vrea să arate viitorul nostru?",
        answers: ["Împreună, fericiți și cu multe amintiri", "Separați", "Fără planuri", "Nu știu"],
        correct: 0
    },
    {
        question: "Dacă ar trebui să te aleg din nou, ce aș face?",
        answers: ["Aș alege pe altcineva", "Aș fugi", "Te-aș alege tot pe tine ❤️"],
        correct: 2
    }
];

let currentQuestion = 0;
let quizScore = 0;
let answerSelected = false;

function startQuiz() {
    currentQuestion = 0;
    quizScore = 0;
    $("quizResult").textContent = "";
    showQuestion();
}

function showQuestion() {
    answerSelected = false;

    const q = quizQuestions[currentQuestion];

    $("quizProgress").textContent =
        `Întrebarea ${currentQuestion + 1} din ${quizQuestions.length}`;

    $("quizQuestion").textContent = q.question;
    $("quizFeedback").textContent = "";

    $("nextQuestionBtn").classList.add("hidden");
    $("quizAnswers").innerHTML = "";

    q.answers.forEach((answer, index) => {
        const b = document.createElement("button");
        b.className = "quiz-answer";

        const label = document.createElement("span");
        label.textContent = answer;

        const icon = document.createElement("span");
        icon.className = "quiz-icon";

        b.append(label, icon);
        b.addEventListener("click", () => checkAnswer(index));

        $("quizAnswers").appendChild(b);
    });
}

function checkAnswer(selected) {
    if (answerSelected) return;

    answerSelected = true;

    const q = quizQuestions[currentQuestion];

    document.querySelectorAll(".quiz-answer").forEach((b, i) => {
        b.disabled = true;

        const icon = b.querySelector(".quiz-icon");

        if (i === q.correct) {
            b.classList.add("correct");
            icon.textContent = "✓";
        } else if (i === selected) {
            b.classList.add("wrong");
            icon.textContent = "✕";
        }
    });

    if (selected === q.correct) {
        quizScore++;
        $("quizFeedback").textContent = "BRAVOOO! Ai răspuns corect! ❤️";
    } else {
        $("quizFeedback").textContent =
            "Ups! Nu-i chiar așa. Uite care era răspunsul corect! ❤️";
    }

    $("nextQuestionBtn").textContent =
        currentQuestion === quizQuestions.length - 1
            ? "VEZI REZULTATUL ❤️"
            : "URMĂTOAREA ÎNTREBARE →";

    $("nextQuestionBtn").classList.remove("hidden");
}

$("nextQuestionBtn").addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
});

function finishQuiz() {
    $("quizQuestion").textContent = "Ai terminat quiz-ul! ❤️";
    $("quizAnswers").innerHTML = "";
    $("quizProgress").textContent = "Quiz complet!";
    $("quizFeedback").textContent = "";
    $("nextQuestionBtn").classList.add("hidden");

    $("quizResult").textContent =
        `Ai răspuns corect la ${quizScore} din 5 întrebări! ❤️`;

    setTimeout(() => {
        quizPage.classList.add("hidden");
        $("interactiveWorld").classList.remove("hidden");
        $("interactiveWorld").scrollIntoView({ behavior: "smooth" });
        showGame(0);
    }, 1800);
}

startQuizBtn.addEventListener("click", () => {
    loveAcceptedPage.classList.add("hidden");
    quizPage.classList.remove("hidden");

    startQuiz();
    quizPage.scrollIntoView({ behavior: "smooth" });
});

// Jocurile sunt afișate unul câte unul.
const gameCards = [...document.querySelectorAll(".game-card")];
const transition = $("gameTransition");
const nextGameButton = $("nextGameButton");

let activeGame = 0;

function showGame(index) {
    activeGame = index;

    gameCards.forEach((card, i) => {
        card.classList.toggle("hidden", i !== index);
    });

    $("gameCounter").textContent =
        `Jocul ${index + 1} din ${gameCards.length}`;

    transition.classList.remove("hidden");

    $("nextGameMessage").textContent =
        index === gameCards.length - 1
            ? "Ai terminat toate cele 12 joculețe! ❤️"
            : "Urmează următorul joculețzzz ❤️";

    nextGameButton.textContent =
        index === gameCards.length - 1
            ? "VEZI MESAJUL FINAL ❤️"
            : "URMĂTORUL JOCULEȚ ❤️";
}

nextGameButton.addEventListener("click", () => {
    if (activeGame < gameCards.length - 1) {
        showGame(activeGame + 1);
        gameCards[activeGame].scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    } else {
        $("interactiveWorld").classList.add("hidden");
        $("finalNote").classList.remove("hidden");

        $("finalNote").scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
});

// 1. Cutia cu surprize.
const giftMessages = [
    "Ai primit un milion de pupici! ❤️",
    "Un motiv în plus să zâmbești astăzi!",
    "Ești cel mai frumos cadou din viața mea.",
    "Dacă aș putea, ți-aș oferi toate stelele.",
    "Premiul tău: o îmbrățișare infinită!",
    "Te iubesc mai mult decât ieri! 💗"
];

$("giftButton").addEventListener("click", function () {
    $("giftResult").textContent =
        giftMessages[Math.floor(Math.random() * giftMessages.length)];

    this.textContent = "🎉";
});

// 2. Slider iubire.
$("loveSlider").addEventListener("input", function () {
    const v = Number(this.value);

    $("lovePercentage").textContent = v + "%";

    $("sliderMessage").textContent =
        v < 30 ? "Așa puțin? Mai încearcă! 🥺" :
        v < 70 ? "Mai avem loc de iubire! ❤️" :
        v < 100 ? "Aproape de maxim! 💗" :
        "Și eu te iubesc de 1000%! ❤️";
});

// 3. Roata.
const challenges = [
    "Trimite-mi 3 pupici! 😘",
    "Spune-mi 3 lucruri care îți plac la mine.",
    "Promite-mi o întâlnire frumoasă!",
    "Spune-mi ce ai face dacă aș fi lângă tine.",
    "Alege o dorință pentru noi doi.",
    "Dă-mi o îmbrățișare cât de mare poți!",
    "Spune-mi un lucru pe care nu mi l-ai spus niciodată.",
    "Trimite-mi un mesaj drăguț! ❤️"
];

let wheelBusy = false;

$("spinButton").addEventListener("click", () => {
    if (wheelBusy) return;

    wheelBusy = true;
    $("wheelResult").textContent = "Roata se învârte...";

    const wheel = $("wheel");
    wheel.style.animation = "none";

    void wheel.offsetWidth;

    wheel.style.animation = "wheelSpin 2s ease-out";

    setTimeout(() => {
        $("wheelResult").textContent =
            challenges[Math.floor(Math.random() * challenges.length)];

        wheel.style.animation = "none";
        wheelBusy = false;
    }, 2000);
});

// 4. Lacăt.
const secretPassword = "0210";

$("unlockButton").addEventListener("click", () => {
    const ok = $("secretCode").value === secretPassword;

    $("lockResult").textContent = ok
        ? "LACĂT DESCUIAT! ❤️ Ai descoperit secretul meu! Te iubesc!"
        : "Cod greșit! Mai încearcă! 🔒";

    $("lockResult").style.color = ok ? "#35cf80" : "#ff7777";
});

// 5. Plicuri.
const letters = [
    "Îmi place fiecare secundă petrecută alături de tine. ❤️",
    "Vreau să construim împreună cât mai multe amintiri.",
    "Dacă aș putea schimba ceva în trecut, te-aș întâlni mai devreme. 💗"
];

document.querySelectorAll(".envelope").forEach(btn => {
    btn.addEventListener("click", function () {
        $("letterResult").textContent =
            letters[Number(this.dataset.letter)];

        this.textContent = "💖";
    });
});

// 6. Adevărat sau fals.
const tfQuestions = [
    { question: "Dragoș te iubește foarte mult.", answer: true },
    { question: "Dragoș nu vrea să creeze amintiri cu tine.", answer: false },
    { question: "Ești o persoană importantă pentru Dragoș.", answer: true },
    { question: "Dragoș ar prefera să nu te mai vadă.", answer: false },
    { question: "Povestea voastră merită continuată.", answer: true }
];

let tfIndex = 0;
let tfScore = 0;
let tfAnswered = false;

function showTF() {
    $("trueFalseQuestion").textContent = tfQuestions[tfIndex].question;

    $("trueFalseProgress").textContent =
        `Întrebarea ${tfIndex + 1} din ${tfQuestions.length}`;

    $("trueFalseResult").textContent = "";
    tfAnswered = false;
}

function answerTF(value) {
    if (tfAnswered) return;

    tfAnswered = true;

    const q = tfQuestions[tfIndex];

    if (value === q.answer) {
        tfScore++;
        $("trueFalseResult").textContent = "Corect! ❤️ ✓";
    } else {
        $("trueFalseResult").textContent =
            "Nu chiar! Răspunsul corect era " +
            (q.answer ? "ADEVĂRAT ❤️" : "FALS ❤️");
    }

    setTimeout(() => {
        tfIndex++;

        if (tfIndex < tfQuestions.length) {
            showTF();
        } else {
            $("trueFalseQuestion").textContent = "Ai terminat jocul!";

            $("trueFalseResult").textContent =
                `Scorul tău: ${tfScore} din 5! ❤️`;

            $("trueFalseProgress").textContent = "Felicitări!";

            setTimeout(() => {
                tfIndex = 0;
                tfScore = 0;
                showTF();
            }, 3500);
        }
    }, 1600);
}

$("trueButton").addEventListener("click", () => answerTF(true));
$("falseButton").addEventListener("click", () => answerTF(false));

showTF();

// 7. Găsește inimioarele.
let heartsFound = 0;

for (let i = 0; i < 15; i++) {
    const heart = document.createElement("button");

    heart.className = "hunt-heart";
    heart.textContent = "♡";

    heart.addEventListener("click", function () {
        if (this.classList.contains("found")) return;

        this.classList.add("found");
        this.textContent = "❤️";

        heartsFound++;

        $("heartProgress").textContent =
            heartsFound === 15
                ? "LE-AI GĂSIT PE TOATE! ❤️ Ești minunată!"
                : `Ai găsit ${heartsFound} din 15 inimioare!`;
    });

    $("heartHunt").appendChild(heart);
}

// 8. Mașina timpului.
const timeMessages = {
    past: "Trecutul nostru este plin de amintiri pe care nu vreau să le uit niciodată. ❤️",
    present: "Prezentul este mai frumos pentru că te am în viața mea. 💗",
    future: "În viitor vreau să fim tot noi doi, cu și mai multe amintiri frumoase. ❤️"
};

document.querySelectorAll(".time-button").forEach(b => {
    b.addEventListener("click", () => {
        $("timeResult").textContent = timeMessages[b.dataset.time];
    });
});

// 9. Generator de întâlniri.
const dateIdeas = [
    "O seară de film, popcorn și îmbrățișări. 🍿",
    "O plimbare romantică sub stele. 🌙",
    "O cină pregătită împreună. 🍝",
    "O excursie spontană doar noi doi. 🚗",
    "O zi întreagă fără telefoane, doar noi. ❤️",
    "O seară cu muzică și dans. 🎶",
    "O întâlnire surpriză într-un loc special. 💗",
    "O zi în care facem tot ce ne dorim împreună."
];

$("dateButton").addEventListener("click", () => {
    $("dateResult").textContent =
        dateIdeas[Math.floor(Math.random() * dateIdeas.length)];
});

// 10. Quiz personal.
const personalQuestions = [
    {
        question: "Care este culoarea mea preferată?",
        answers: ["Negru", "Roșu", "Albastru", "Mov"],
        correct: 0
    },
    {
        question: "Ce prefer să fac în timpul liber?",
        answers: ["Să dorm", "Să mă joc", "Să gătesc"],
        correct: 1
    },
    {
        question: "Care este visul meu?",
        answers: ["Să călătoresc", "Să am o motocicletă", "Să devin bucătar"],
        correct: 1
    },
    {
        question: "Ce contează cel mai mult pentru mine?",
        answers: ["Banii", "Faima", "Familia și oamenii dragi"],
        correct: 2
    },
    {
        question: "Pe cine iubesc cel mai mult?",
        answers: ["Pe mine", "Pe Ana Maria ❤️", "Pe nimeni"],
        correct: 1
    }
];

let personalIndex = 0;
let personalPoints = 0;
let personalLocked = false;

function showPersonal() {
    personalLocked = false;

    const q = personalQuestions[personalIndex];

    $("personalQuestion").textContent = q.question;
    $("personalFeedback").textContent = "";

    $("personalNext").classList.add("hidden");
    $("personalAnswers").innerHTML = "";

    q.answers.forEach((answer, index) => {
        const b = document.createElement("button");

        b.className = "personal-option";
        b.textContent = answer;

        b.addEventListener("click", () => {
            if (personalLocked) return;

            personalLocked = true;

            [...$("personalAnswers").querySelectorAll("button")].forEach((other, i) => {
                other.disabled = true;

                if (i === q.correct) {
                    other.classList.add("correct");
                    other.textContent += " ✓";
                }

                if (i === index && i !== q.correct) {
                    other.classList.add("wrong");
                    other.textContent += " ✕";
                }
            });

            if (index === q.correct) {
                personalPoints++;
                $("personalFeedback").textContent =
                    "BRAVO! Mă cunoști foarte bine! ❤️";
            } else {
                $("personalFeedback").textContent =
                    "Ups! Mai ai câte ceva de descoperit despre mine! ❤️";
            }

            $("personalNext").classList.remove("hidden");
        });

        $("personalAnswers").appendChild(b);
    });
}

$("personalNext").addEventListener("click", () => {
    personalIndex++;

    if (personalIndex < personalQuestions.length) {
        showPersonal();
    } else {
        $("personalQuestion").textContent = "Quiz terminat! ❤️";
        $("personalAnswers").innerHTML = "";

        $("personalFeedback").textContent =
            `Ai obținut ${personalPoints} din 5 răspunsuri corecte!`;

        $("personalNext").classList.add("hidden");

        personalIndex = 0;
        personalPoints = 0;
    }
});

showPersonal();

// 11. Mesaj amestecat.
const secretWords = ["Tu", "ești", "totul", "pentru", "mine ❤️"];
const shuffledWords = ["mine ❤️", "Tu", "pentru", "totul", "ești"];
const selectedWords = [];

function showWords() {
    $("wordOptions").innerHTML = "";

    shuffledWords.forEach(word => {
        const b = document.createElement("button");

        b.className = "word-piece";
        b.textContent = word;

        if (selectedWords.includes(word)) {
            b.classList.add("selected");
            b.disabled = true;
        }

        b.addEventListener("click", () => {
            if (selectedWords.includes(word)) return;

            selectedWords.push(word);
            $("wordAnswer").textContent = selectedWords.join(" ");

            showWords();
        });

        $("wordOptions").appendChild(b);
    });
}

showWords();

$("checkWords").addEventListener("click", () => {
    const correct =
        selectedWords.join(" ") === secretWords.join(" ");

    if (correct) {
        $("wordResult").textContent =
            "AI REUȘIT! ❤️ Tu ești totul pentru mine!";
    } else {
        $("wordResult").textContent =
            "Nu este încă ordinea corectă. Mai încearcă!";

        selectedWords.length = 0;
        $("wordAnswer").textContent = "";

        showWords();
    }
});

// 12. Butonul infinit.
const infiniteMessages = [
    "Și eu te iubesc! ❤️",
    "Încă o dată! 😘",
    "Nu mă satur niciodată de tine!",
    "Ai primit un pupic virtual! 💋",
    "Ești persoana mea preferată!",
    "Te-aș alege de fiecare dată!",
    "Mai vrei un pupic? ❤️",
    "Te iubesc până la infinit! ♾️"
];

let infiniteCount = 0;

$("infiniteButton").addEventListener("click", function () {
    infiniteCount++;

    $("infiniteResult").textContent =
        infiniteMessages[Math.floor(Math.random() * infiniteMessages.length)];

    $("infiniteCount").textContent = "Apăsări: " + infiniteCount;

    this.style.transform = "scale(1.2)";

    setTimeout(() => {
        this.style.transform = "scale(1)";
    }, 200);
});