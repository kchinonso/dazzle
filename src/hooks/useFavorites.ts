import { useState, useEffect } from 'react';

const useFavorites = () => {
    const [favorites, setFavorites] = useState<string[]>(() => {
        // Retrieve favorites from local storage when initializing
        const storedFavorites = localStorage.getItem('favorites');
        return storedFavorites ? JSON.parse(storedFavorites) : [];
    });

    const addFavorite = (item: string) => {
        setFavorites((prevFavorites) => {
            const newFavorites = [...prevFavorites, item];
            localStorage.setItem('favorites', JSON.stringify(newFavorites));
            return newFavorites;
        });
    };

    const removeFavorite = (item: string) => {
        setFavorites((prevFavorites) => {
            const newFavorites = prevFavorites.filter(favorite => favorite !== item);
            localStorage.setItem('favorites', JSON.stringify(newFavorites));
            return newFavorites;
        });
    };

    const clearFavorites = () => {
        setFavorites([]);
        localStorage.removeItem('favorites');
    };

    return {
        favorites,
        addFavorite,
        removeFavorite,
        clearFavorites,
    };
};

export default useFavorites;