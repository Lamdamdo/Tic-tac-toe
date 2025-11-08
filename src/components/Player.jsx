import { useState } from "react"
export default function Player({initialName, symbol, isActive,onChangeName}){
    const [isEditing,setisEditing] = useState(false);
    const [playerName, setPlayerName] = useState(initialName);
    function handleEditClick(){
        setisEditing((editing) => !editing);
        if(isEditing){
        onChangeName(symbol,playerName);
    }}
    //in js {!} sign helps us to get opposite of the value written 
    //lekin hme is practice ko nhi use krege
    //react team strongly recommend krti h ki state chnge k liye hm function change kre agr state m change krna h too

    function handleChange(event) {
        
        setPlayerName(event.target.value);
    }
    let editablePlayerName = <span className="player-name">{playerName}</span>;
    
    // let btnCaption = "Edit";
    
    if(isEditing){
        editablePlayerName = (
        <input type = "text" required value={playerName} onChange={handleChange}/>
    );
    // btnCaption = "Save";
    }

    return(
        <li className={isActive ? 'active':undefined}>
            <span className="player">
            {editablePlayerName}
            <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>
        </li>
    )
}