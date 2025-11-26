
import { Dispatch, SetStateAction } from "react";
type cellType = {
    turn: string;
    setTurn: Dispatch<SetStateAction<string>>;
    id: number;
    setCell: Dispatch<SetStateAction<string[]>>;
    cell: string[];
    winners: string
}
const Cell = ({ turn, setTurn, id, setCell, cell, winners }: cellType) => {
    const handlechange = (turn: string) => {
        let copyc = [...cell]
        copyc[id] = turn
        setCell(copyc)
    }
    const handleClick = () => {
        if (!winners) {
            const notaken = !cell[id]
            if (notaken) {
                if (turn === "X") {
                    handlechange("X")
                    setTurn("O")
                }
                else if (turn === "O") {
                    handlechange("O")
                    setTurn("X")
                }
            }
        }
    }
    return (
        <div className="cell" onClick={handleClick}>
            <div className={cell[id]}>{cell[id] ? (cell[id] === "O" ? "O" : "X") : ""}</div>
        </div>
    );
}
export default Cell;