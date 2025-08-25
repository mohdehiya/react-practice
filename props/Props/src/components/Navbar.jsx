import React, { useState } from 'react';

const NameList = () => {
  const [inputValue, setInputValue] = useState('');
  const [names, setNames] = useState([]);

  const handleAdd = () => {
    if (inputValue.trim() !== '') {
      setNames([...names, inputValue]);
      setInputValue('');
    }
  };

  const handleDelete = (index) => {
    const updatedList = names.filter((_, i) => i !== index);
    setNames(updatedList);
  };

  return (
    <div>
      <input 
        type="text" 
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter name"
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {names.map((name, index) => (
          <li key={index}>
            {name} 
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NameList;