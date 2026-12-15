import React, { useContext } from "react";
import { Card, IconButton, Chip } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { ShopContext } from "../../context/ShopContext";
import { useNavigate } from "react-router-dom";
import { isPresentInFavorite } from "../../config/Logic";

function RestaurantCard({ item }) {
  const { addToFavorite, favorites } = useContext(ShopContext);
  const navigate = useNavigate();
  const jwt = localStorage.getItem("jwt");

  const handleAddToFavorite = () => {
    addToFavorite({ jwt, restaurantId: item.id });
  };

  const handleNavigateToRestaurant = () => {
    // if (item.open) {
    //   navigate(`/restaurant/${item.address.city}/${item.name}/${item.id}`);
    // }
    navigate(`/restaurant/${item.address.city}/${item.name}/${item.id}`);
  };

  return (
    <Card className=" w-[18rem]">
      <div
        className={`${true ? "cursor-pointer" : "cursor-not-allowed"} relative`}
      >
        <img
          className="w-full h-[10rem] rounded-t-md object-cover"
          src={item.images?.[0]}
          alt={item.name}
        />
        <Chip
          size="small"
          className="absolute top-2 left-2"
          color={item.open ? "success" : "error"}
          label={item.open ? "open" : "closed"}
        />
      </div>
      <div className="textPart p-4 lg:flex w-full justify-between">
        <div className="space-y-1">
          <p
            onClick={handleNavigateToRestaurant}
            cursor-pointer
            className="font-semibold text-lg"
          >
            {item.name}
          </p>
          <p className="text-gray-500 text-sm">{item.description}</p>
        </div>
        <div className="">
          <IconButton onClick={handleAddToFavorite}>
            {true ? (
              // {isPresentInFavorite(favorites, item) ? (
              <FavoriteIcon />
            ) : (
              <FavoriteBorderIcon />
            )}
          </IconButton>
        </div>
      </div>
    </Card>
  );
}

export default RestaurantCard;
