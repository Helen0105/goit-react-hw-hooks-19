import "./Searchbar.css";
import { useState, useContext } from "react";
import { ImageContext } from "../../context/ImageContext";

function SearchBar() {
  const [inputValue, setInputValue] = useState("");
  
  const { searchImages } = useContext(ImageContext);

  const handleSubmit = (evt) => {
    evt.preventDefault();

    if (inputValue === "") {
      return;
    }

    searchImages(inputValue);
  };

  return (
    <header className="searchbar">
      <form className="form" onSubmit={handleSubmit}>
        <button type="submit" className="button">
          <span className="button-label">Search</span>
        </button>

        <input
          value={inputValue}
          onChange={(evt) => setInputValue(evt.target.value)}
          className="input"
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
        />
      </form>
    </header>
  );
}

export default SearchBar;
