import { useState } from 'react';
import './style.css';

function Square({value, onSquareClick, isWinning}) {
  let className = "square";
  if (isWinning) {
    className += " winning-square";
  }
  if (value === 'X') {
    className += " x-player";
  } else if (value === 'O') {
    className += " o-player";
  }
  
  return (
    <button className={className} onClick={onSquareClick}>
      {value}
    </button>
  );
}

function WinningLine({ winningSquares }) {
  if (!winningSquares) return null;

  const getLineClass = (squares) => {
    const [a, b, c] = squares;
    
    // Horizontal lines
    if (a === 0 && b === 1 && c === 2) return 'winning-line horizontal-0';
    if (a === 3 && b === 4 && c === 5) return 'winning-line horizontal-1';
    if (a === 6 && b === 7 && c === 8) return 'winning-line horizontal-2';
    
    // Vertical lines
    if (a === 0 && b === 3 && c === 6) return 'winning-line vertical-0';
    if (a === 1 && b === 4 && c === 7) return 'winning-line vertical-1';
    if (a === 2 && b === 5 && c === 8) return 'winning-line vertical-2';
    
    // Diagonal lines
    if (a === 0 && b === 4 && c === 8) return 'winning-line diagonal-0';
    if (a === 2 && b === 4 && c === 6) return 'winning-line diagonal-1';
    
    return '';
  };

  return <div className={getLineClass(winningSquares)}></div>;
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares).winner || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares);
  }

  const result = calculateWinner(squares);
  const winner = result.winner;
  const winningSquares = result.winningSquares;
  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <>
      <h1>Tic Tac Toe by Jolene Le</h1>
      <h2>CS 651 - Web Systems</h2>
      <div className={winner ? "status winner-status" : "status"}>{status}</div>
      <div className="game-board" style={{ position: 'relative' }}>
        <div className="board-row">
          <Square value={squares[0]} onSquareClick={() => handleClick(0)} isWinning={winningSquares && winningSquares.includes(0)} />
          <Square value={squares[1]} onSquareClick={() => handleClick(1)} isWinning={winningSquares && winningSquares.includes(1)} />
          <Square value={squares[2]} onSquareClick={() => handleClick(2)} isWinning={winningSquares && winningSquares.includes(2)} />
        </div>
        <div className="board-row">
          <Square value={squares[3]} onSquareClick={() => handleClick(3)} isWinning={winningSquares && winningSquares.includes(3)} />
          <Square value={squares[4]} onSquareClick={() => handleClick(4)} isWinning={winningSquares && winningSquares.includes(4)} />
          <Square value={squares[5]} onSquareClick={() => handleClick(5)} isWinning={winningSquares && winningSquares.includes(5)} />
        </div>
        <div className="board-row">
          <Square value={squares[6]} onSquareClick={() => handleClick(6)} isWinning={winningSquares && winningSquares.includes(6)} />
          <Square value={squares[7]} onSquareClick={() => handleClick(7)} isWinning={winningSquares && winningSquares.includes(7)} />
          <Square value={squares[8]} onSquareClick={() => handleClick(8)} isWinning={winningSquares && winningSquares.includes(8)} />
        </div>
        <WinningLine winningSquares={winningSquares} />
      </div>
    </>
  );
}

export default function Game() {
  const [xIsNext, setXIsNext] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    setXIsNext(!xIsNext);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
    setXIsNext(nextMove % 2 === 0);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = 'Go to move #' + move;
    } else {
      description = 'Go to game start';
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return {
        winner: squares[a],
        winningSquares: [a, b, c]
      };
    }
  }
  return { winner: null, winningSquares: null };
}
