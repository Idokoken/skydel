import React, { useState, useContext, useEffect } from "react";
import {
  Divider,
  FormControl,
  Grid,
  RadioGroup,
  Typography,
  FormControlLabel,
  Radio,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import MenuCard from "./MenuCard";
import { ShopContext } from "../../context/ShopContext";
import { useNavigate, useParams } from "react-router-dom";
import { RestaurantContext } from "../../context/restaurant/RestaurantContext";
import { MenuContext } from "../../context/menu/MenuContext";

// const categories = ["Pizza", "Bryani", "Burger", "Chicen ", "Rice"];
const foodTypes = [
  { label: "all", value: "all" },
  { label: "vagetarian", value: "vegetarian only" },
  { label: "Non-vegetarian", value: "non-vegetarian" },
  { label: "Seasonal", value: "seasonal" },
];
const menu = [1, 1, 1, 1, 1];

function RestaurantDetails() {
  const [foodType, setFoodType] = useState("all");
  const { addToFavorite, favorites } = useContext(ShopContext);
  const { restaurant, getRestaurantById, GetRestaurantsCategory, categories } =
    useContext(RestaurantContext);
  const { menuItems, getMenuItemsByRestaurantId } = useContext(MenuContext);
  const navigate = useNavigate();
  const jwt = localStorage.getItem("jwt");

  const [selectedCategory, setSelectdCategory] = useState("");

  const { id, city } = useParams();

  const handleFilter = (e) => {
    setFoodType(e.target.value);
    console.log(e.target.value, e.target.name);
  };
  const handleFilterCategory = (e, value) => {
    setSelectdCategory(value);
    console.log(e.target.value, e.target.name, value);
  };

  useEffect(() => {
    getRestaurantById({ jwt, id });
    GetRestaurantsCategory({ jwt, restaurantId: id });
  }, []);

  useEffect(() => {
    getMenuItemsByRestaurantId({
      jwt,
      restaurantId: id,
      vegetarian: foodType === "vegetarian",
      nonveg: foodType === "non_vegetarian",
      seasonal: foodType === "seasonal",
      foodCategory: selectedCategory,
    });
  }, [selectedCategory, foodType]);

  // console.log(menuItems);

  return (
    <div className="px-5 lg:px-20">
      <section>
        <h3 className="text-gray-500 py-2 mt-10">
          Home/Indian/Bento Fast Food
        </h3>
        <div className="pt-3 pb-5">
          <h1 className="text-4xl font-semibold">{restaurant?.name}</h1>
          <p className="text-gray-500 mt-1">{restaurant?.description}</p>
          <div className="space-y-3 mt-3">
            <p className="text-gray-500 flex items-center gap-3">
              <LocationOnIcon />
              {/* <span>{restaurant.address?.city}</span> */}
            </p>
            <p className="text-gray-500 flex items-center gap-3">
              <CalendarTodayIcon />
              <span>Mon - Sun 9:00 AM - 9:00 PM (Today)</span>
            </p>
          </div>
        </div>
        <div className="">
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <img
                src={restaurant?.images?.[0]}
                alt={restaurant?.name}
                className="w-full h-[40vh] object-cover"
              />
            </Grid>
            <Grid item xs={12} lg={6}>
              <img
                src={restaurant?.images?.[1]}
                alt={restaurant?.name}
                className="w-full h-[40vh] object-cover"
              />
            </Grid>
            <Grid item xs={12} lg={6}>
              <img
                src="https://res.cloudinary.com/dmb6bzbfi/image/upload/v1733369870/pillars/ektq1enls3jhawc7n7bu.jpg"
                alt=""
                className="w-full h-[40vh] object-cover"
              />
            </Grid>
          </Grid>
        </div>
      </section>
      <Divider />
      <section className="pt-[2rem] lg:flex relative">
        <div className="space-y-10 lg:w-[20%] filter">
          <div className="box space-y-5 lg:sticky top-28 p-5 shadow-md">
            <div className="">
              <Typography variant="h5" sx={{ paddingBottom: "1rem" }}>
                Food Type
              </Typography>
              <FormControl>
                <RadioGroup
                  className="py-10 space-y-5"
                  Component={"filedset"}
                  name="food_category"
                  value={selectedCategory}
                  onChange={handleFilterCategory}
                >
                  {foodTypes.map((item, id) => (
                    <FormControlLabel
                      key={id}
                      value={item.value}
                      control={<Radio />}
                      label={item.label}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </div>

            <Divider />
            <div className="">
              <Typography variant="h5" sx={{ paddingBottom: "1rem" }}>
                Food Category
              </Typography>
              <FormControl>
                <RadioGroup
                  className="py-10 space-y-5"
                  Component={"filedset"}
                  name="food_category"
                  value={selectedCategory}
                  onChange={handleFilterCategory}
                >
                  {categories.map((item, id) => (
                    <FormControlLabel
                      key={id}
                      value={item.name}
                      control={<Radio />}
                      label={item.name}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </div>
          </div>
        </div>
        <div className="space-y-5 lg:w-[80%] lg:pl-10 filter">
          {menuItems?.map((item, id) => (
            <MenuCard key={id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default RestaurantDetails;
