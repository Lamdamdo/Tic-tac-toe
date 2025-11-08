

export default function GameBoard({onSelectSquare ,board}){
    

    // const [gameBoard, setGameBoard]=useState(initialGameBoard);
    
    // function hanleSelecetSquare(rowIndex,colIndex,){
    //     // setGameBoard((prevGameBoard) => {
    //     // prevGameBoard[rowIndex][colIndex] = 'X';
    //     // return prevGameBoard;

    //     // });
    // setGameBoard((prevGameBoard)=>{
    //     const updatedBoard = [...prevGameBoard.map(innerArray => [...innerArray])];
    //     updatedBoard[rowIndex][colIndex] = activePlayeSymbol;
    //     return updatedBoard;
    // });
    // onSelectSquare();
    // }
    return(
    <ol id = "game-board">
       {board.map ((row, rowIndex) => (
        <li key = {rowIndex}>
        <ol>
            {row.map ((playerSymbol, colIndex )=> (
                <li key = {colIndex}>
                    <button onClick={() => onSelectSquare(rowIndex, colIndex)} 
                    disabled={playerSymbol !== null}>
                        {playerSymbol}
                        </button>
                    </li>
                    ))}
        </ol>
       </li>
       ))}
    </ol>
    );
}