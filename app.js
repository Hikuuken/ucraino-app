const statusElement = document.querySelector("#status");
const startButton = document.querySelector("#startButton");

async function loadCourse() {
  try {
    const response = await fetch("./data/course.json");

    if (!response.ok) {
      throw new Error(`Errore HTTP: ${response.status}`);
    }

    const course = await response.json();
    statusElement.textContent =
      `${course.title}: ${course.units.length} unità predisposte.`;
  } catch (error) {
    console.error(error);
    statusElement.textContent =
      "Il motore è pronto, ma non riesce ancora a caricare i dati.";
  }
}

startButton.addEventListener("click", () => {
  statusElement.textContent =
    "Perfetto. Lo scheletro funziona: ora possiamo costruire la prima lezione.";
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .catch((error) => console.error("Service worker:", error));
  });
}

loadCourse();
