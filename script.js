const form = document.getElementById("search-form");
const input = document.getElementById("word-input");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const word = input.value.trim();

  if (word === "") {
    resultDiv.innerHTML = "<p>Please enter a word.</p>";
    return;
  }

  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Word not found");
      }
      return response.json();
    })
    .then(data => {
      displayWord(data[0]);
    })
    .catch(error => {
      resultDiv.innerHTML = `<p>${error.message}</p>`;
    });
});

function displayWord(wordData) {
  const meaning = wordData.meanings[0];
  const definition = meaning.definitions[0].definition;

  resultDiv.innerHTML = `
    <h2>${wordData.word}</h2>
    <p><strong>Part of Speech:</strong> ${meaning.partOfSpeech}</p>
    <p><strong>Definition:</strong> ${definition}</p>
  `;
}