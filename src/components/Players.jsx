import { useState } from "react";

export default function Players({
  playerName,
  playerSymbol,
  isActive,
  onSelectName,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedPlayerName, setEditedPlayerName] = useState(playerName);

  const handleIsEditing = function () {
    setIsEditing((prevIsEditing) => !prevIsEditing);
    if (isEditing) {
      onSelectName(playerSymbol, editedPlayerName);
    }
  };

  const handleEditName = function (event) {
    setEditedPlayerName(event.target.value);
  };

  let content = isEditing ? (
    <input type="text" value={editedPlayerName} onChange={handleEditName} />
  ) : (
    <span className="player-name">{editedPlayerName}</span>
  );

  return (
    <li className={`player ${isActive ? "active" : ""}`}>
      <span>
        {content}
        <span className="player-symbol">{playerSymbol}</span>
      </span>
      <button onClick={handleIsEditing}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}
