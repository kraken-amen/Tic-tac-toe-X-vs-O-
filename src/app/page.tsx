"use client"
import "./globals.css"
import Cell from "./compo/cell";
import { useState, useEffect } from "react";
function Home() {
  const winner = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ]
  const [cell, setCell] = useState(["", "", "", "", "", "", "", "", ""]);
  const [turn, setTurn] = useState("X");
  const [winners, setWinners] = useState("");

  useEffect(() => {
    winner.forEach((item) => {
      const Owin = item.every((index) => cell[index] === "O")
      const Xwin = item.every((index) => cell[index] === "X")
      if (Owin) {
        setWinners("O wins")
      }
      if (Xwin) {
        setWinners("X wins")
      }
    })
    if ((cell.every((item) => item != "")) && (!winners)) {
      setWinners("draw")
    }
  }, [cell, winners])
  return (
    <div className="page">
      <h1>X O</h1>
      <div className="all">
        <div className="board">
          {cell.map((item, index) =>
          (<Cell id={index}
            turn={turn}
            setTurn={setTurn}
            key={index}
            setCell={setCell}
            cell={cell}
            winners={winners} />)
          )}
        </div>
      </div>
      <div>{winners}</div>
      <div>{winners ? "" : `it's now ${turn} turn!`}</div>
    </div>
  );
}
export default Home;

