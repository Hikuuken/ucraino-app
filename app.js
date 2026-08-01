const appElement = document.querySelector("#app");

const STORAGE_KEY = "ucraino-progress-v2";

const EMBEDDED_COURSE = {"id":"ukrainian-a1","title":"Ucraino dalle fondamenta","subtitle":"Capire, usare, ricordare","language":"uk","interfaceLanguage":"it","version":2,"units":[{"id":"unit-01","number":1,"title":"Decifrare il cirillico","description":"Leggi le prime lettere senza affidarti alla memoria cieca.","locked":false,"lessons":["alphabet-01","alphabet-02","alphabet-03"]},{"id":"unit-02","number":2,"title":"Salutare e presentarsi","description":"Prime frasi, identità e incontri reali.","locked":true,"lessons":[]}]};

const EMBEDDED_LESSONS = {"lessons":[{"id":"alphabet-01","unitId":"unit-01","order":1,"title":"Le lettere che già conosci","subtitle":"A, K, M, O e T","icon":"А","xp":20,"available":true,"steps":[{"type":"intro","kicker":"Lezione 1","title":"Non partire da zero","text":"L'alfabeto ucraino è cirillico, ma alcune lettere si leggono quasi esattamente come in italiano. Oggi ne prendiamo cinque: А, К, М, О e Т.","exampleTitle":"Obiettivo","exampleText":"Riconoscerle subito dentro parole vere."},{"type":"letter","kicker":"Lettera familiare","title":"А si legge A","letter":"А","text":"Qui non c'è nessuna trappola: la forma e il suono sono familiari.","exampleTitle":"мама","exampleText":"mama — mamma","speak":"мама"},{"type":"quiz","kicker":"Controllo rapido","question":"Quale suono rappresenta la lettera ucraina А?","options":["A","R","V"],"correctIndex":0,"explanation":"А corrisponde al nostro suono A."},{"type":"letter","kicker":"Blocco familiare","title":"К, М, О e Т","letter":"КОМТ","text":"Anche queste mantengono un valore molto intuitivo: K, M, O e T. È il primo terreno sicuro da cui partire.","exampleTitle":"томат","exampleText":"tomat — pomodoro","speak":"томат"},{"type":"quiz","kicker":"Leggi, non indovinare","question":"Come leggeresti la parola «томат»?","options":["tomat","romar","vomat"],"correctIndex":0,"explanation":"Т = T, О = O, М = M, А = A. Quindi: tomat."},{"type":"quiz","kicker":"Ultimo colpo","question":"Quale parola contiene soltanto lettere già affrontate?","options":["мама","вода","їжа"],"correctIndex":0,"explanation":"мама usa soltanto М e А. Le altre contengono lettere che vedremo più avanti."},{"type":"summary","kicker":"Debrief","title":"Cinque lettere conquistate","text":"Ora sai leggere А, К, М, О e Т. Non le hai memorizzate come simboli isolati: le hai usate dentro parole.","items":["А = A","К = K","М = M","О = O","Т = T"]}]},{"id":"alphabet-02","unitId":"unit-01","order":2,"title":"Le prime lettere-trappola","subtitle":"В, Н, Р e С","icon":"В","xp":25,"available":false,"steps":[]},{"id":"alphabet-03","unitId":"unit-01","order":3,"title":"Leggere la prima insegna","subtitle":"Combinare ciò che sai","icon":"Ї","xp":25,"available":false,"steps":[]}]};

const defaultProgress = {
  xp: 0,
  streak: 0,
  completedLessons: [],
  attempts: {},
  lastStudyDate: null
};

const state = {
  course: null,
  lessons: [],
  progress: loadProgress(),
  currentLesson: null,
  currentStepIndex: 0,
  answers: [],
  selectedAnswer: null,
  checkedAnswer: false
};

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...defaultProgress, ...(saved || {}) };
  } catch {
    return { ...defaultProgress };
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
}

async function loadData() {
  try {
    const [courseResponse, lessonsResponse] = await Promise.all([
      fetch("./data/course.json", { cache: "no-store" }),
      fetch("./data/lessons.json", { cache: "no-store" })
    ]);

    if (!courseResponse.ok || !lessonsResponse.ok) {
      throw new Error("File dati non disponibili.");
    }

    const courseData = await courseResponse.json();
    const lessonsData = await lessonsResponse.json();

    const courseIsCompatible =
      Array.isArray(courseData.units) &&
      courseData.units.every((unit) => Array.isArray(unit.lessons));

    const lessonsAreCompatible = Array.isArray(lessonsData.lessons);

    if (!courseIsCompatible || !lessonsAreCompatible) {
      throw new Error("File dati appartenenti a una versione precedente.");
    }

    state.course = courseData;
    state.lessons = lessonsData.lessons;
  } catch (error) {
    console.warn(
      "Caricamento dei JSON fallito. Uso dei dati interni di sicurezza:",
      error
    );

    state.course = EMBEDDED_COURSE;
    state.lessons = EMBEDDED_LESSONS.lessons;
  }

  renderHome();
}

function renderHome() {
  const completedCount = state.progress.completedLessons.length;
  const availableLessons = state.lessons.filter((lesson) => lesson.available).length;
  const completionPercentage = availableLessons
    ? Math.round((completedCount / availableLessons) * 100)
    : 0;

  appElement.innerHTML = `
    <main class="screen">
      <header class="home-header">
        <div class="brand">
          <span class="brand-kicker">Українська</span>
          <h1>${escapeHtml(state.course.title)}</h1>
        </div>

        <div class="stats" aria-label="Statistiche">
          <div class="stat-pill">
            <strong>${state.progress.xp}</strong>
            <span>XP</span>
          </div>
          <div class="stat-pill">
            <strong>${state.progress.streak}</strong>
            <span>Serie</span>
          </div>
        </div>
      </header>

      <section class="hero">
        <span class="section-kicker">Corso A1 · Prototipo</span>
        <h2>Impara capendo. Non a pappagallo.</h2>
        <p>
          Ogni lezione introduce una regola, la usa in contesto e spiega
          esattamente perché una risposta è corretta o sbagliata.
        </p>

        <div class="progress-wrap">
          <div class="progress-meta">
            <span>Progresso disponibile</span>
            <strong>${completionPercentage}%</strong>
          </div>
          <div class="progress-track" aria-label="Progresso ${completionPercentage}%">
            <div class="progress-fill" style="width: ${completionPercentage}%"></div>
          </div>
        </div>
      </section>

      <div class="section-title">
        <div>
          <span class="section-kicker">Percorso</span>
          <h2>Le tue unità</h2>
        </div>
      </div>

      <section aria-label="Unità del corso">
        ${state.course.units.map(renderUnitCard).join("")}
      </section>
    </main>
  `;

  document.querySelectorAll("[data-lesson-id]").forEach((button) => {
    button.addEventListener("click", () => startLesson(button.dataset.lessonId));
  });
}

function renderUnitCard(unit) {
  const unitLessons = unit.lessons
    .map((lessonId) => state.lessons.find((lesson) => lesson.id === lessonId))
    .filter(Boolean);

  return `
    <article class="unit-card ${unit.locked ? "locked" : ""}">
      <div class="unit-head">
        <div class="unit-number">${unit.locked ? "🔒" : unit.number}</div>
        <div class="unit-copy">
          <span class="card-kicker">Unità ${unit.number}</span>
          <h3>${escapeHtml(unit.title)}</h3>
          <p>${escapeHtml(unit.description)}</p>
        </div>
      </div>

      <div class="lesson-list">
        ${
          unitLessons.length
            ? unitLessons.map(renderLessonRow).join("")
            : `
              <button class="lesson-row" type="button" disabled>
                <span class="lesson-icon">—</span>
                <span class="lesson-name">
                  <strong>In preparazione</strong>
                  <span>Questa unità arriverà più avanti.</span>
                </span>
              </button>
            `
        }
      </div>
    </article>
  `;
}

function renderLessonRow(lesson) {
  const completed = state.progress.completedLessons.includes(lesson.id);

  return `
    <button
      class="lesson-row ${completed ? "completed" : ""}"
      type="button"
      ${lesson.available ? `data-lesson-id="${lesson.id}"` : "disabled"}
    >
      <span class="lesson-icon">${completed ? "✓" : escapeHtml(lesson.icon)}</span>
      <span class="lesson-name">
        <strong>${escapeHtml(lesson.title)}</strong>
        <span>${escapeHtml(lesson.subtitle)} · ${lesson.xp} XP</span>
      </span>
      <span class="lesson-arrow">${lesson.available ? "›" : "🔒"}</span>
    </button>
  `;
}

function startLesson(lessonId) {
  const lesson = state.lessons.find((item) => item.id === lessonId);

  if (!lesson || !lesson.available) return;

  state.currentLesson = lesson;
  state.currentStepIndex = 0;
  state.answers = [];
  state.selectedAnswer = null;
  state.checkedAnswer = false;

  renderLesson();
}

function renderLesson() {
  const lesson = state.currentLesson;
  const step = lesson.steps[state.currentStepIndex];
  const progress = Math.round(
    ((state.currentStepIndex + 1) / lesson.steps.length) * 100
  );

  appElement.innerHTML = `
    <main class="screen">
      <header class="lesson-header">
        <button class="back-button" id="exitLesson" type="button" aria-label="Esci dalla lezione">←</button>

        <div class="lesson-header-copy">
          <strong>${escapeHtml(lesson.title)}</strong>
          <span>Passaggio ${state.currentStepIndex + 1} di ${lesson.steps.length}</span>
        </div>

        <div class="lesson-progress">
          <div class="progress-track" aria-label="Lezione ${progress}%">
            <div class="progress-fill" style="width: ${progress}%"></div>
          </div>
        </div>
      </header>

      <section class="lesson-stage">
        <article class="lesson-card">
          ${renderStep(step)}
        </article>

        <div class="lesson-actions">
          ${renderLessonActions(step)}
        </div>
      </section>
    </main>
  `;

  bindLessonEvents(step);
}

function renderStep(step) {
  switch (step.type) {
    case "intro":
      return `
        <span class="card-kicker">${escapeHtml(step.kicker)}</span>
        <h2>${escapeHtml(step.title)}</h2>
        <p>${escapeHtml(step.text)}</p>
        <div class="example-box">
          <strong>${escapeHtml(step.exampleTitle)}</strong>
          <span>${escapeHtml(step.exampleText)}</span>
        </div>
      `;

    case "letter":
      return `
        <span class="card-kicker">${escapeHtml(step.kicker)}</span>
        <h2>${escapeHtml(step.title)}</h2>
        <div class="big-letter">${escapeHtml(step.letter)}</div>
        <p>${escapeHtml(step.text)}</p>
        <div class="example-box">
          <strong>${escapeHtml(step.exampleTitle)}</strong>
          <span>${escapeHtml(step.exampleText)}</span>
        </div>
        <button class="pronounce-button" id="pronounceButton" type="button">
          🔊 Ascolta
        </button>
      `;

    case "quiz":
      return `
        <span class="card-kicker">${escapeHtml(step.kicker)}</span>
        <h2 class="question">${escapeHtml(step.question)}</h2>

        <div class="options">
          ${step.options
            .map((option, index) => {
              const classes = ["option"];

              if (state.selectedAnswer === index) classes.push("selected");

              if (state.checkedAnswer) {
                if (index === step.correctIndex) classes.push("correct");
                else if (index === state.selectedAnswer) classes.push("wrong");
              }

              return `
                <button
                  class="${classes.join(" ")}"
                  type="button"
                  data-answer-index="${index}"
                  ${state.checkedAnswer ? "disabled" : ""}
                >
                  ${escapeHtml(option)}
                </button>
              `;
            })
            .join("")}
        </div>

        ${
          state.checkedAnswer
            ? `
              <div class="feedback ${
                state.selectedAnswer === step.correctIndex ? "good" : "bad"
              }">
                <strong>${
                  state.selectedAnswer === step.correctIndex
                    ? "Corretto."
                    : "Non ancora."
                }</strong>
                ${escapeHtml(step.explanation)}
              </div>
            `
            : ""
        }
      `;

    case "summary":
      return `
        <span class="card-kicker">${escapeHtml(step.kicker)}</span>
        <h2>${escapeHtml(step.title)}</h2>
        <p>${escapeHtml(step.text)}</p>
        <div class="example-box">
          ${step.items
            .map((item) => `<strong>${escapeHtml(item)}</strong>`)
            .join("")}
        </div>
      `;

    default:
      return "<p>Contenuto non riconosciuto.</p>";
  }
}

function renderLessonActions(step) {
  if (step.type === "quiz" && !state.checkedAnswer) {
    return `
      <button
        class="primary-button"
        id="checkAnswer"
        type="button"
        ${state.selectedAnswer === null ? "disabled" : ""}
      >
        Controlla risposta
      </button>
    `;
  }

  const isLastStep =
    state.currentStepIndex === state.currentLesson.steps.length - 1;

  return `
    <button class="primary-button" id="nextStep" type="button">
      ${isLastStep ? "Completa lezione" : "Continua"}
    </button>
  `;
}

function bindLessonEvents(step) {
  document.querySelector("#exitLesson")?.addEventListener("click", renderHome);

  document.querySelector("#pronounceButton")?.addEventListener("click", () => {
    speakUkrainian(step.speak);
  });

  document.querySelectorAll("[data-answer-index]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedAnswer = Number(button.dataset.answerIndex);
      renderLesson();
    });
  });

  document.querySelector("#checkAnswer")?.addEventListener("click", () => {
    if (state.selectedAnswer === null) return;

    state.checkedAnswer = true;
    state.answers.push({
      stepIndex: state.currentStepIndex,
      selectedIndex: state.selectedAnswer,
      correct: state.selectedAnswer === step.correctIndex
    });

    renderLesson();
  });

  document.querySelector("#nextStep")?.addEventListener("click", goToNextStep);
}

function goToNextStep() {
  const isLastStep =
    state.currentStepIndex === state.currentLesson.steps.length - 1;

  if (isLastStep) {
    completeLesson();
    return;
  }

  state.currentStepIndex += 1;
  state.selectedAnswer = null;
  state.checkedAnswer = false;
  renderLesson();
}

function completeLesson() {
  const lesson = state.currentLesson;
  const correctAnswers = state.answers.filter((answer) => answer.correct).length;
  const quizCount = state.answers.length;
  const score = quizCount
    ? Math.round((correctAnswers / quizCount) * 100)
    : 100;

  const alreadyCompleted = state.progress.completedLessons.includes(lesson.id);

  if (!alreadyCompleted) {
    state.progress.completedLessons.push(lesson.id);
    state.progress.xp += lesson.xp;
  }

  state.progress.attempts[lesson.id] =
    (state.progress.attempts[lesson.id] || 0) + 1;
  state.progress.lastStudyDate = new Date().toISOString();
  saveProgress();

  appElement.innerHTML = `
    <main class="screen">
      <section class="lesson-stage">
        <article class="lesson-card result-card">
          <span class="card-kicker">Lezione completata</span>
          <div class="result-medal">✓</div>
          <h2>${score === 100 ? "Pulito." : "Missione compiuta."}</h2>
          <p>
            Hai terminato «${escapeHtml(lesson.title)}».
            Gli errori non vengono nascosti: servono a decidere cosa ripassare.
          </p>

          <ul>
            <li><span>Risposte corrette</span><strong>${correctAnswers}/${quizCount}</strong></li>
            <li><span>Punteggio</span><strong>${score}%</strong></li>
            <li><span>Esperienza ottenuta</span><strong>${alreadyCompleted ? 0 : lesson.xp} XP</strong></li>
          </ul>

          <button class="primary-button" id="returnHome" type="button">
            Torna al percorso
          </button>
          <button class="secondary-button" id="repeatLesson" type="button">
            Ripeti la lezione
          </button>
        </article>
      </section>
    </main>
  `;

  document.querySelector("#returnHome").addEventListener("click", renderHome);
  document
    .querySelector("#repeatLesson")
    .addEventListener("click", () => startLesson(lesson.id));
}

function speakUkrainian(text) {
  if (!("speechSynthesis" in window) || !text) {
    alert("La sintesi vocale non è disponibile su questo dispositivo.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "uk-UA";
  utterance.rate = 0.8;

  const voices = window.speechSynthesis.getVoices();
  const ukrainianVoice = voices.find((voice) =>
    voice.lang.toLowerCase().startsWith("uk")
  );

  if (ukrainianVoice) {
    utterance.voice = ukrainianVoice;
  }

  window.speechSynthesis.speak(utterance);
}

function renderError(message) {
  appElement.innerHTML = `
    <main class="error-screen">
      <section class="error-box">
        <span class="card-kicker">Errore</span>
        <h1>L'app non riesce a partire.</h1>
        <p>${escapeHtml(message)}</p>
        <button class="primary-button" type="button" onclick="location.reload()">
          Riprova
        </button>
      </section>
    </main>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .catch((error) => console.error("Service worker:", error));
  });
}

loadData();
