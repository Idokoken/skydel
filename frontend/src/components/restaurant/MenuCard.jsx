import React, { useContext, useState } from "react";
import {
  Button,
  Typography,
  FormGroup,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { categorizeIngredients } from "../util/CategorizeIngredients";
import { CartContext } from "../../context/cart/CartContext";

const demo = [
  {
    category: "Nuts and Seeds",
    ingredients: ["Cashew"],
  },
  {
    category: "Protein",
    ingredients: ["Grandnut Beef", "Bacon Streps"],
  },
];

function MenuCard({ item }) {
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const { addItemToCart } = useContext(CartContext);

  const handleCheckBoxChange = (itemName) => {
    if (selectedIngredients.includes(itemName)) {
      setSelectedIngredients(
        selectedIngredients.filter((item) => item !== itemName),
      );
    } else {
      setSelectedIngredients([...selectedIngredients, itemName]);
    }
  };

  const handleAddItemToCart = (e) => {
    e.preventDefault();
    const reqData = {
      token: localStorage.getItem("jwt"),
      cartItem: {
        foodId: item.foodId,
        quantity: 1,
        ingredients: selectedIngredients,
      },
    };
    addItemToCart(reqData);
    console.log("req data", reqData);
  };

  // console.log(item.foodId);

  return (
    <div>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <div className="lg:flex items-center justify-between">
            <div className="lg:flex items-center lg:gap-5">
              <img
                className="w-[7rem] h-[7rem] object-cover"
                src={item.images[0]}
                alt=""
              />
              <div className="space-y-1 lg:space-5 lg:max-w-2xl">
                <p className="font-semibold text-xl">{item.name}</p>
                <p>${item.price}</p>
                <p className="">{item.description}</p>
              </div>
            </div>
          </div>
        </AccordionSummary>
        <AccordionDetails>
          <form onSubmit={handleAddItemToCart}>
            <div className="flex gap-5 flex-wrap">
              {Object.keys(categorizeIngredients(item.ingredients)).map(
                (category, i) => (
                  <div key={i}>
                    <p>{category}</p>

                    <FormGroup>
                      {categorizeIngredients(item.ingredients)[category].map(
                        (ingr, id) => (
                          <FormControlLabel
                            key={ingr.name}
                            onChange={() => handleCheckBoxChange(ingr.name)}
                            control={<Checkbox />}
                            label={ingr.name}
                          />
                        ),
                      )}
                    </FormGroup>
                  </div>
                ),
              )}
            </div>
            <div className="pt-5">
              <Button
                type="submit"
                variant="contained"
                disabled={false}
                // onClick={handleAddItemToCart}
              >
                {true ? "Add to Cart" : "Out of Stock"}
              </Button>
            </div>
          </form>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}

export default MenuCard;
