import React, { useContext } from "react";
import { Favorite } from "@mui/icons-material";
import RestaurantCard from "../restaurant/RestaurantCard";
import { ShopContext } from "../../context/ShopContext";

function Favorites() {
  const { favorites } = useContext(ShopContext);

  return (
    <div>
      <h1 className="py-5 text-xl font-semibold text-center">My Favorites</h1>
      <div className="flex flex-wrap gap-3 justify-center">
        {[1, 1, 1].map((item, id) => (
          <RestaurantCard key={id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;
