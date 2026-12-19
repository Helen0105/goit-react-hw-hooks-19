import { useState } from 'react';
import SearchBar from './components/Searchbar/Searchbar';
import ImageGallery from './components/ImageGallery/ImageGallery';
import './App.css';

function App() {
  const [images, setImages] = useState([]);

  return (
    <>
      <SearchBar />
      <ImageGallery images={images} />
    </>
  );
}

export default App;
