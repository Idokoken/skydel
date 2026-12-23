import { createContext, useReducer } from "react";
import {
  FIND_CART_REQUEST,
  FIND_CART_SUCCESS,
  FIND_CART_FAILURE,
  CLEAR_CART_REQUEST,
  CLEAR_CART_SUCCESS,
  CLEAR_CART_FAILURE,
  GET_ALL_CART_ITEMS_REQUEST,
  GET_ALL_CART_ITEMS_SUCCESS,
  GET_ALL_CART_ITEMS_FAILURE,
  ADD_ITEM_TO_CART_REQUEST,
  ADD_ITEM_TO_CART_SUCCESS,
  ADD_ITEM_TO_CART_FAILURE,
  UPDATE_CARTITEM_REQUEST,
  UPDATE_CARTITEM_SUCCESS,
  UPDATE_CARTITEM_FAILURE,
  REMOVE_CARTITEM_REQUEST,
  REMOVE_CARTITEM_SUCCESS,
  REMOVE_CARTITEM_FAILURE,
} from "./CartActions";
import { CartReducer, initialState } from "./CartReducer";
import { api } from "../../config/API.jsx";

export const CartContext = createContext();

const CartContextProvider = (props) => {
  const [state, dispatch] = useReducer(CartReducer, initialState);

  //   .....Find Cart.....
  const findCart = async (token) => {
    dispatch({ type: FIND_CART_REQUEST });
    try {
      const { data } = await api.get(`/api/cart`, {
        headers: { token },
      });
      dispatch({
        type: FIND_CART_SUCCESS,
        payload: data,
      });
      console.log("Cart Successfully Fetched", data);
    } catch (error) {
      dispatch({
        type: FIND_CART_FAILURE,
        payload: error,
      });
      console.log(error);
    }
  };

  //   .....Get All Cart Items.....
  const getAllCartItems = async (reqData) => {
    dispatch({ type: GET_ALL_CART_ITEMS_REQUEST });
    try {
      const { data } = await api.get(`/api/cart/${reqData.cartId}/items `, {
        headers: { Authorization: `Bearer ${reqData.token}` },
      });
      dispatch({
        type: GET_ALL_CART_ITEMS_SUCCESS,
        payload: data,
      });
      console.log("All Cart Items Successfully Fetched", data);
    } catch (error) {
      dispatch({
        type: GET_ALL_CART_ITEMS_FAILURE,
        payload: error,
      });
      console.log(error);
    }
  };

  //   .....Add Item to Cart.....
  const addItemToCart = async (reqData) => {
    dispatch({ type: ADD_ITEM_TO_CART_REQUEST });
    try {
      const { data } = await api.put(`/api/cart/add`, reqData.cartItem, {
        headers: { Authorization: `Bearer ${reqData.token}` },
      });
      dispatch({
        type: ADD_ITEM_TO_CART_SUCCESS,
        payload: data,
      });
      console.log("Items Successfully added to Cart", data);
    } catch (error) {
      dispatch({
        type: ADD_ITEM_TO_CART_FAILURE,
        payload: error.message,
      });
      console.log(error);
    }
  };

  //   .....Update Cart Item.....
  const updateCartItem = async (reqData) => {
    dispatch({ type: UPDATE_CARTITEM_REQUEST });
    try {
      const { data } = await api.put(
        `/api/cart/cart-item/update`,
        reqData.cartItem,
        {
          headers: { Authorization: `Bearer ${reqData.jwt}` },
        },
      );
      dispatch({
        type: UPDATE_CARTITEM_SUCCESS,
        payload: data,
      });
      console.log("Cart item successfull updated", data);
    } catch (error) {
      dispatch({
        type: UPDATE_CARTITEM_FAILURE,
        payload: error.message,
      });
      console.log(error);
    }
  };

  //   .....Remove Cart Item.....
  const removeCartItem = async ({ cartItemId, jwt }) => {
    dispatch({ type: REMOVE_CARTITEM_REQUEST });
    try {
      await api.delete(`/api/cart/cart-item/remove/${cartItemId}`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      dispatch({
        type: REMOVE_CARTITEM_SUCCESS,
        payload: null,
      });
      console.log("Cart item successfull removed");
    } catch (error) {
      dispatch({
        type: REMOVE_CARTITEM_FAILURE,
        payload: error.message,
      });
      console.log(error);
    }
  };

  //   .....Clear All Item in the Cart.....
  const clearCart = async ({ cartItemId, jwt }) => {
    dispatch({ type: CLEAR_CART_REQUEST });
    try {
      const { data } = await api.put(
        `/api/cart/clear`,
        {},
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("jwt")}` },
        },
      );
      dispatch({
        type: CLEAR_CART_SUCCESS,
        payload: data,
      });
      console.log("Cart item successfully cleared", data);
    } catch (error) {
      dispatch({
        type: CLEAR_CART_FAILURE,
        payload: error.message,
      });
      console.log(error);
    }
  };

  const value = {
    ...state,
    findCart,
    getAllCartItems,
    addItemToCart,
    updateCartItem,
    removeCartItem,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>{props.children}</CartContext.Provider>
  );
};

export default CartContextProvider;
