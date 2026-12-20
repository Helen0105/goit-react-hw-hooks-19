import { useState } from "react";

import "./App.css";
import SearchBar from "./components/Searchbar/Searchbar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
// import Button from './components/Button/Button';
// import Loader from './components/Loader/Loader';
import Modal from './components/Modal/Modal';
import { ImageContext } from "./context/ImageContext";
import { useContext } from "react";

function App() {
  // const [selectedImage, setSelectedImage] = useState(null);

  // const images = [
  //   {
  //     id: 1015,
  //     webformatURL:
  //       "https://images.unsplash.com/photo-1518635017498-87f514b751ba?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //     tags: "Полуниця",
  //   },
  //   {
  //     id: 1018,
  //     webformatURL:
  //       "https://images.unsplash.com/photo-1562136644-70ce109c4111?q=80&w=1373&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //     tags: "Природа та туманні гори",
  //   },
  //   {
  //     id: 1025,
  //     webformatURL:
  //       "https://images.unsplash.com/photo-1776395051886-d9da9064f69c?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //     tags: "Песик",
  //   },
  //   {
  //     id: 106,
  //     webformatURL:
  //       "https://images.unsplash.com/photo-1555231955-348aa2312e19?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //     tags: "Ніжні рожеві квіти на гілці",
  //   },
  //   {
  //     id: 152,
  //     webformatURL:
  //       "https://images.unsplash.com/photo-1655552360629-9653e5d57f01?q=80&w=1487&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //     tags: "Солодощі",
  //   },
  //   {
  //     id: 1080,
  //     webformatURL:
  //       "https://images.unsplash.com/photo-1558899381-fccf8f068de9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //     tags: "Рожеві хмари на світанку",
  //   },
  // ];

  // const [images, setImages] = useState([]);

const {images} = useContext(ImageContext)

  return (
    <>
      <SearchBar />
      <ImageGallery images={images} />

      {/* <Button/>
      <Loader/>
      <Modal/> */}

      {/* <button
        onClick={() =>
          setSelectedImage(
            "https://plus.unsplash.com/premium_vector-1711987249259-7b0aa5927e6e?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          )
        }
        type="button"
      >
        Open modal
      </button> */}

      {/* {selectedImage && (
        <Modal image={selectedImage} onClose={() => setSelectedImage(null)} />
      )} */}
    </>
  );
}

export default App;
