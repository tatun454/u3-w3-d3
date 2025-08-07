import React from "react";
import { Button } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { addToFavorites, removeFromFavorites } from "../redux/favoritesSlice";

const FavoriteButton = ({ companyName }) => {
  const favorites = useSelector((state) => state.favorites.companies);
  const dispatch = useDispatch();

  const isFavorite = favorites.includes(companyName);

  const handleToggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFromFavorites(companyName));
    } else {
      dispatch(addToFavorites(companyName));
    }
  };

  return (
    <Button
      variant={isFavorite ? "warning" : "outline-primary"}
      size="sm"
      onClick={handleToggleFavorite}
      className="ms-2"
    >
      {isFavorite ? "★ Favorited" : "☆ Add to Favorites"}
    </Button>
  );
};

export default FavoriteButton;
