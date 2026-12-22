import ImageGalleryItem from "../ImageGalleryItem/ImageGalleryItem";
import "./ImageGallery.css";
import { useContext } from "react";
import { ImageContext } from "../../context/ImageContext";

function ImageGallery() {
  const {images} = useContext(ImageContext)
  return (
    <ul className="gallery">
      {images.map((image) => {
        return (
          <ImageGalleryItem
            key={image.id}
            image={image}
          />
        );
      })}
    </ul>
  );
}

export default ImageGallery;
