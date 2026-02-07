import { useState } from "react";
import { WINNING_COMBINATIONS } from "./winning-combinations";

import Players from "./components/Players";
import GameBoard from "./components/GameBoard";
import Log from "./components/Log";
import GameOver from "./components/GameOver";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

const deriveStateSymbol = function (gameTurn) {
  let symbol = "X";
  if (gameTurn.length > 0 && gameTurn[0].player === "X") {
    symbol = "O";
  }
  return symbol;
};

function App() {
  const [gameTurn, setGameTurn] = useState([]);
  const [players, setPlayers] = useState({
    X: "Player 1",
    O: "Player 2",
  });

  let setSymbol = deriveStateSymbol(gameTurn);
  let gameBoard = [...initialGameBoard.map((innerArray) => [...innerArray])];
  let winner;

  for (let turn of gameTurn) {
    const { square, player } = turn;
    const { row, col } = square;

    gameBoard[row][col] = player;
  }

  for (let combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol =
      gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol =
      gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol =
      gameBoard[combination[2].row][combination[2].column];

    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      winner = players[firstSquareSymbol];
    }
  }

  const handleChangeSymbol = function (rowIndex, colIndex) {
    setGameTurn((prevGameTurn) => {
      const symbol = deriveStateSymbol(prevGameTurn);

      const updatedGameTurn = [
        { square: { row: rowIndex, col: colIndex }, player: symbol },
        ...prevGameTurn,
      ];

      return updatedGameTurn;
    });
  };

  const handleRematch = function () {
    setGameTurn([]);
  };

  const handlePlayers = function (symbol, playerName) {
    setPlayers((prevPlayersName) => {
      return {
        ...prevPlayersName,
        [symbol]: playerName,
      };
    });
  };

  const hasDraw = gameTurn.length === 9 && !winner;

  return (
    <>
      <header>
        <h1>React Tic-Tac-Toe</h1>

        <main id="game-container">
          <ol id="players" className="highlight-player">
            <Players
              playerName="Player 1"
              playerSymbol="X"
              isActive={setSymbol === "X"}
              onSelectName={handlePlayers}
            />
            <Players
              playerName="Player 2"
              playerSymbol="O"
              isActive={setSymbol === "O"}
              onSelectName={handlePlayers}
            />
          </ol>
          {(winner || hasDraw) && (
            <GameOver winner={winner} onRematch={handleRematch} />
          )}

          <GameBoard
            onSelectSquare={handleChangeSymbol}
            gameBoard={gameBoard}
          />
        </main>
        <Log turns={gameTurn} />
      </header>
    </>
  );
}

export default App;
