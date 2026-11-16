import { createContext, useReducer } from "react";
import {
  GET_INGREDIENTS,
  UPDATE_STOCK,
  CREATE_INGREDIENT_REQUEST,
  CREATE_INGREDIENT_SUCCESS,
  CREATE_INGREDIENT_FAILURE,
  CREATE_INGREDIENT_CATEGORY_REQUEST,
  CREATE_INGREDIENT_CATEGORY_SUCCESS,
  CREATE_INGREDIENT_CATEGORY_FAILURE,
  GET_INGREDIENT_CATEGORY_REQUEST,
  GET_INGREDIENT_CATEGORY_SUCCESS,
  GET_INGREDIENT_CATEGORY_FAILURE,
} from "./IngredientAction";
import { IngredeintReducer, initialState } from "./IngredientReducer";
import { api } from "../../config/API";

export const IngredientContext = createContext();

const IngredientContextProvider = (props) => {
  const [state, dispatch] = useReducer(IngredeintReducer, initialState);

  //   Get Ingredient of Restaurant
  const getIngredientOfRestaurant = async ({ id, jwt }) => {
    try {
      const { data } = await api.get(
        `/api/admin/ingredients/restaurant/${id}`,
        {
          headers: { Authorization: `Bearer ${jwt}` },
        },
      );
      dispatch({
        type: GET_INGREDIENTS,
        payload: data,
      });
      console.log("All Ingredients Successfully fetched", data);
    } catch (error) {
      console.log(error);
    }
  };

  //   Create Ingredient
  const createIngredient = async ({ data, jwt }) => {
    // dispatch({ type: CREATE_INGREDIENT_REQUEST });
    try {
      const { data } = await api.post(`/api/admin/ingredients`, data, {
        headers: { Authorization: `Bearer ${jwt}` },
      });

      dispatch({
        type: CREATE_INGREDIENT_SUCCESS,
        payload: data,
      });
      console.log("Ingredient successfully created", data);
    } catch (error) {
      //   dispatch({
      //     type: CREATE_INGREDIENT_FAILURE,
      //     payload: error.message,
      //   });
      console.log(error);
    }
  };

  //   Create Ingredient Category
  const createIngredientCategory = async ({ data, jwt }) => {
    // dispatch({ type: CREATE_INGREDIENT_CATEGORY_REQUEST });
    try {
      const { data } = await api.post(`/api/admin/ingredients/category`, data, {
        headers: { Authorization: `Bearer ${jwt}` },
      });

      dispatch({
        type: CREATE_INGREDIENT_CATEGORY_SUCCESS,
        payload: data,
      });
      console.log("Ingredient Category successfully created", data);
    } catch (error) {
      //   dispatch({
      //     type: CREATE_INGREDIENT_CATEGORY_FAILURE,
      //     payload: error.message,
      //   });
      console.log(error);
    }
  };

  //   Get Ingredient Category
  const getIngredientCategory = async ({ id, jwt }) => {
    // dispatch({ type: CREATE_INGREDIENT_CATEGORY_REQUEST });
    try {
      const { data } = await api.get(
        `/api/admin/ingredients/restaurant/${id}/category`,
        {
          headers: { Authorization: `Bearer ${jwt}` },
        },
      );

      dispatch({
        type: GET_INGREDIENT_CATEGORY_SUCCESS,
        payload: data,
      });
      console.log("Ingredient Category successfully Fetched", data);
    } catch (error) {
      //   dispatch({
      //     type: CREATE_INGREDIENT_CATEGORY_FAILURE,
      //     payload: error.message,
      //   });
      console.log(error);
    }
  };

  //   Update Stock Ingredient
  const updateStockOfIngredient = async ({ id, jwt }) => {
    // dispatch({ type: CREATE_INGREDIENT_CATEGORY_REQUEST });
    try {
      const { data } = await api.put(
        `/api/admin/ingredients/${id}/stock`,
        {},
        {
          headers: { Authorization: `Bearer ${jwt}` },
        },
      );

      dispatch({
        type: UPDATE_STOCK,
        payload: data,
      });
      console.log("Ingredient Stock Successfully Updated", data);
    } catch (error) {
      //   dispatch({
      //     type: CREATE_INGREDIENT_CATEGORY_FAILURE,
      //     payload: error.message,
      //   });
      console.log(error);
    }
  };

  const value = {
    ...state,
    getIngredientOfRestaurant,
    createIngredient,
    createIngredientCategory,
    getIngredientCategory,
    updateStockOfIngredient,
  };

  return (
    <IngredientContext.Provider value={value}>
      {props.children}
    </IngredientContext.Provider>
  );
};

export default IngredientContextProvider;
