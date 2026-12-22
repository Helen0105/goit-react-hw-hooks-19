import { createContext, useState } from "react";

export const ImageContext = createContext();

export function ImageProvider({ children }) {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const searchImages = async (searchQuery) => {
    setIsLoading(true);
    setError(null);
    setImages([]);
    setQuery(searchQuery);
    setPage(1);

    try {
      // const API_KEY = import.meta.env.VITE_API_KEY;
      const API_KEY = "59324904-a3f60e8f86f6a61e09e4eb46d";

      const params = new URLSearchParams({
        key: API_KEY,
        q: searchQuery,
        page: 1,
        image_type: "photo",
        orientation: "horizontal",
        per_page: 12,
      });

    const res = await fetch("https://pixabay.com/api/?" + params);



      if (!res.ok) {
        throw new Error("Помилка завантаження зображень");
      }

      const data = await res.json();
      setImages(data.hits);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ImageContext.Provider
      value={{
        images,
        setImages,
        query,
        setQuery,
        page,
        setPage,
        isLoading,
        setIsLoading,
        error,
        setError,
        selectedImage,
        setSelectedImage,
        searchImages,
      }}
    >
      {children}
    </ImageContext.Provider>
  );
}
