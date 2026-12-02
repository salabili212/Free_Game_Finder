# Free Game Finder

I made this website so people can find free games in one place. On the main page, you can see all the games or search for a game by its name.

## How to Use It

1. Type a game name in the search box and click **Search**. Clear the box and search again to show all the games.
2. Hover over a game card to see a short description.
3. Click the card to add the game to **Clicked Games**. You stay on the main page when you do this.
4. Click **Clicked Games** to see more information about the games you picked. Click **Back to Games** to go back.
5. Click **Visit Game** on a card to open the game's website.

The clicked games are saved for the current browser tab.

## API

I used the [FreeToGame API](https://www.freetogame.com/api-doc) to get the game data.

- `/api/games` gets the list of games for the main page.
- `/api/game?id=GAME_ID` gets the full details for one game using its ID.

The API does not require an API key. The game data and images come from [FreeToGame](https://www.freetogame.com/).

## What I Used

- **HTML** for the two pages.
- **Bootstrap** for the layout, cards, and buttons.
- **Vanilla JavaScript** to get the games, search by name, and save the games you click.
- **GitHub Pages** to publish the website.

## Live Website
[open Free Game FInder](https://salabili212.github.io/Free_Game_Finder/)
