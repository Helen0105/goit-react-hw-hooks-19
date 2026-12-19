import ImageGalleryItem from "../ImageGalleryItem/ImageGalleryItem";
import "./ImageGallery.css";

function ImageGallery({ images }) {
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
