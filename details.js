const clickedGames = JSON.parse(sessionStorage.getItem("clickedGames") || "[]");
const clickedGameList = document.getElementById("clickedGameList");
const gameTemplate = document.getElementById("gameTemplate");
const gameMessage = document.getElementById("gameMessage");

function showGame(game) {
  const card = gameTemplate.content.cloneNode(true);

  card.querySelector(".card-title").textContent = game.title;

  const image = card.querySelector(".card-img-top");
  image.src = game.thumbnail;
  image.alt = game.title;

  card.querySelector(".game-info").textContent =
    `${game.genre} · ${game.platform}`;

  card.querySelector(".game-description").textContent = game.description;

  clickedGameList.append(card);
}

async function loadClickedGames() {
  if (clickedGames.length === 0) {
    gameMessage.textContent = "No games clicked yet.";
    return;
  }

  let failedGames = 0;

  for (const gameId of clickedGames) {
    try {
      const response = await fetch(
        `https://www.freetogame.com/api/game?id=${encodeURIComponent(gameId)}`
      );

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const game = await response.json();
      showGame(game);
    } catch (error) {
      failedGames++;
      console.error("Could not load game:", gameId, error);
    }
  }

  if (failedGames === 0) {
    gameMessage.hidden = true;
  } else if (failedGames === clickedGames.length) {
    gameMessage.textContent = "Could not load your clicked games.";
  } else {
    gameMessage.textContent = "Some games could not be loaded.";
  }
}

loadClickedGames();