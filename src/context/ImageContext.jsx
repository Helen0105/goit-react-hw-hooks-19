//images
//query
//page
//isloading
//error
//selectedImage

import { createContext, useState } from "react";

export const ImageContext = createContext();

export function ImageProvider({ children }) {
  const [images, setImages] = useState([
    {
      id: 1015,
      webformatURL:
        "https://images.unsplash.com/photo-1518635017498-87f514b751ba?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      tags: "Полуниця",
    },
    {
      id: 1018,
      webformatURL:
        "https://images.unsplash.com/photo-1562136644-70ce109c4111?q=80&w=1373&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      tags: "Природа та туманні гори",
    },
    {
      id: 1025,
      webformatURL:
        "https://images.unsplash.com/photo-1776395051886-d9da9064f69c?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      tags: "Песик",
    },
    {
      id: 106,
      webformatURL:
        "https://images.unsplash.com/photo-1555231955-348aa2312e19?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      tags: "Ніжні рожеві квіти на гілці",
    },
    {
      id: 152,
      webformatURL:
        "https://images.unsplash.com/photo-1655552360629-9653e5d57f01?q=80&w=1487&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      tags: "Солодощі",
    },
    {
      id: 1080,
      webformatURL:
        "https://images.unsplash.com/photo-1558899381-fccf8f068de9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      tags: "Рожеві хмари на світанку",
    },
  ]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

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
      }}
    >
      {children}
    </ImageContext.Provider>
  );
}
