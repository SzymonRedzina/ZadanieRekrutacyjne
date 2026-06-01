import { useState } from 'react';

function DynamicSearch({ options, value, onChange, placeholder, allowCustomValues = true }) {
  const [search, setSearch] = useState("");
  const [index, setIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);


  const filteredOptions = options.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();

      if (filteredOptions.length === 0) {
     
        if (search.trim() && allowCustomValues) {
          onChange([...value, search.trim()]);
          options.push(search.trim());
          setSearch("");
          setIsActive(false);
        }
      } else {
        const selectedItem = filteredOptions[index];
        if (!value.includes(selectedItem)) {
          onChange([...value, selectedItem]);
        }
        setSearch("");
        setIsActive(false);
      }
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((prevIndex) => Math.min(prevIndex + 1, filteredOptions.length - 1));
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((prevIndex) => Math.max(prevIndex - 1, 0));
    }
  };

  const onInputChange = (e) => {
    const inputValue = e.target.value;
    setSearch(inputValue);
    setIndex(0); 
    setIsActive(inputValue !== "");
  };

  const handleSuggestionClick = (item) => {
    if (!value.includes(item)) {
      onChange([...value, item]);
    }
    setSearch("");
    setIsActive(false);
  };

  const deleteItem = (itemToRemove) => {
    onChange(value.filter((item) => item !== itemToRemove));
  };

  return (
    <div className="autocomplete-container">
      <div className="inputDiv">
        {value.map((item, key) => (
          <span key={key} className="findItem">
            {item}
            <button type="button" onClick={() => deleteItem(item)}>×</button>
          </span>
        ))}

        <input
          type="text"
          value={search}
          onChange={onInputChange}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
        />
      </div>
      {isActive && (
        <div className="suggestions-dropdown">
          <ul>
            {filteredOptions.map((item, key) => (
              <li
                key={key}
                className={index === key ? "isActive" : ""}
                onClick={() => handleSuggestionClick(item)}
              >
                {item}
              </li>
            ))}
            {filteredOptions.length === 0 && allowCustomValues && (
              <li className="no-suggestions">
                Kliknij Enter aby dodać: "<strong>{search}</strong>"
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default DynamicSearch;