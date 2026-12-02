var gameList = document.getElementById("gameList");
var searchForm = document.getElementById("searchForm");
var searchInput = document.getElementById("form-control");
var clickedMessage = document.getElementById("clickedMessage");

const sample = gameList.firstElementChild;
let allGames = null;

function showGames(games) {
  if (games.length === 0) {
    gameList.textContent = "No games found.";
    return;
  }

  const cards = document.createDocumentFragment();

  for (const game of games) {
    const card = sample.cloneNode(true);

    card.querySelector(".card-title").textContent = game.title;

    const image = card.querySelector(".card-img-top");
    image.src = game.thumbnail;
    image.alt = game.title;

    card.querySelector(".card-text").textContent =
      `${game.genre} · ${game.platform}`;

    card.querySelector(".game-preview").textContent = game.short_description;
    card.querySelector(".game-link").href = game.game_url;

    const gameButton = card.querySelector(".details-link");
    gameButton.setAttribute("aria-label", `Add ${game.title} to Clicked Games`);

    gameButton.addEventListener("click", function () {
      const clickedGames = JSON.parse(sessionStorage.getItem("clickedGames") || "[]");

      if (clickedGames.includes(game.id)) {
        clickedMessage.textContent = `${game.title} is already in Clicked Games.`;
        return;
      }

      clickedGames.push(game.id);
      sessionStorage.setItem("clickedGames", JSON.stringify(clickedGames));
      clickedMessage.textContent = `Added ${game.title} to Clicked Games.`;
    });

    cards.append(card);
  }

  gameList.replaceChildren(cards);
}

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (allGames === null) {
    return;
  }

  const searchText = searchInput.value.trim().toLowerCase();
  const foundGames = [];

  for (const game of allGames) {
    if (game.title.toLowerCase().includes(searchText)) {
      foundGames.push(game);
    }
  }

  showGames(foundGames);
});

gameList.textContent = "Loading games...";

fetch("https://www.freetogame.com/api/games")
  .then(response => {
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return response.json();
  })
  .then(games => {
    showGames(games);
    allGames = games;
  })
  .catch(error => {
    gameList.textContent = "Could not load games. Try refreshing the page.";
    console.error("Could not display games:", error);
  });