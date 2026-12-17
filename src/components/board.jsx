import { useState } from "react";
import Button from "./button";

export default function Borad() {
    const [isXTurn,setIsXTurn]= useState(true)
    const [squares, setSquares] = useState(Array(9).fill(null))
    
    
    function handleClick(i) {
        const nextSquares = squares.slice();
        if (isXTurn) {
            
            nextSquares[i] = "X";
        } else {
            nextSquares[i] = "O";
        }
        setSquares(nextSquares);
        setIsXTurn(!isXTurn)
    }
const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next player: ' + (isXTurn ? 'X' : 'O');
  }

    return <div className="container flex-column d-flex align-items-center justify-content-center h-100">
 <div className="status">{status}</div>
        <div className="d-flex flex-row">
           <Button handleClick={()=> handleClick(0)} value={squares[0]}/>
           <Button handleClick={()=> handleClick(1)} value={squares[1]}/>
           <Button handleClick={()=> handleClick(2)} value={squares[2]}/>
        </div>
        <div className="d-flex flex-row">
           <Button handleClick={()=> handleClick(3)} value={squares[3]}/>
           <Button handleClick={()=> handleClick(4)} value={squares[4]}/>
           <Button handleClick={()=> handleClick(5)} value={squares[5]}/>
        </div>
        <div className="d-flex flex-row">
           <Button handleClick={()=> handleClick(6)} value={squares[6]}/>
           <Button handleClick={()=> handleClick(7)} value={squares[7]}/>
           <Button handleClick={()=> handleClick(8)} value={squares[8]}/>
        </div>


    </div>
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
      return squares[a];
    }
  }
  return null;
}