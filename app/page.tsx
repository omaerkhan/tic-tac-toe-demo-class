'use client'
import { useState, useEffect } from "react";
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'


export default function Home() {
  const { width, height } = useWindowSize()

  const [player, setPlayer] = useState("X");
  const [values, setValues] = useState(["", "", "", "", "", "", "", "", ""])
  const [winner, setWinner] = useState("");

  // Either return the player who won, or blank of no one won.
  function whoWon() {
    function checkIfThisPlayerWon(p: string): boolean {
      if (values[0] == p && values[1] == p && values[2] == p) return true;
      if (values[3] == p && values[4] == p && values[5] == p) return true;
      if (values[6] == p && values[7] == p && values[8] == p) return true;
      if (values[0] == p && values[3] == p && values[6] == p) return true;
      if (values[1] == p && values[4] == p && values[7] == p) return true;
      if (values[2] == p && values[5] == p && values[8] == p) return true;
      if (values[0] == p && values[4] == p && values[8] == p) return true;
      if (values[6] == p && values[4] == p && values[2] == p) return true;
      return false;
    }

    function anySquaresEmpty(): boolean {
      return values.filter(v => v == "").length > 0
    }

    if (checkIfThisPlayerWon("X")) return "X";
    if (checkIfThisPlayerWon("O")) return "O";
    if (anySquaresEmpty()) return "";
    return "DRAW";
  }
  
  function reset() {
    setPlayer("X");
    setValues(["", "", "", "", "", "", "", "", ""]);
    setWinner("");
  }

  useEffect(() => {
    const w = whoWon();
    if (w != "") {
       setWinner(w);
    }
  }, [values])

  return (
   <div className="bg-blue-800 flex items-center justify-center flex-col">
     <div className="bg-white size-120 flex flex-wrap">
      {
        values.map((value, index) => {
          return <button
                    key={index}
                    className="size-40 border-2 border-black text-black flex items-center justify-center text-9xl"
                    onClick={() => {
                        const currentValue = values[index];
                        if (currentValue != "") return;
                        if (winner != "") return;

                        setValues(values.map((v, i) => i == index ? player : v));
                        setPlayer(player == "X" ? "O" : "X")
                      }
                    }
                  >
            {value}
          </button>
        })
      }
     </div>
     { winner == "DRAW" && <p className="text-4xl m-4">It&apos;s a DRAW!</p>  }
     { winner == "" && <p className="text-4xl m-4">It is {player}&apos;s turn</p> }
     { (winner == "X" || winner == "O") && <p className="text-4xl m-4">Congratulations, {winner} WON!</p>}
     { winner != "" && <button className="border-2 p-1" onClick={reset}>RESET</button>}
     { winner != "" &&  <Confetti width={width} height={height} />}
   </div>
  );
}
