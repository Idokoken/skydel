import { createContext, useReducer } from "react";

import {
  CREATE_ORDER_REQUEST,
  CREATE_ORDER_SUCCESS,
  CREATE_ORDER_FAILURE,
  GET_USERS_ORDERS_REQUEST,
  GET_USERS_ORDERS_SUCCESS,
  GET_USERS_ORDERS_FAILURE,
  GET_USERS_NOTIFICATION_REQUEST,
  GET_USERS_NOTIFICATION_SUCCESS,
  GET_USERS_NOTIFICATION_FAILURE,
} from "./OrderActions";

import { initialState, OrderReducer } from "./OrderReducer";
import { api } from "../../config/API";

export const OrderContext = createContext();

const OrderContextProvider = (props) => {
  const [state, dispatch] = useReducer(OrderReducer, initialState);

  // Create Order
  const createOrder = async (reqdata) => {
    dispatch({ type: CREATE_ORDER_REQUEST });
    try {
      const { data } = await api.post(`/api/order`, reqData.order, {
        headers: { Authorization: `Bearer ${reqData.token}` },
      });
      //   if (data.payment_url) {
      //     window.location.href = data.payment_url;
      //   }
      dispatch({
        type: CREATE_ORDER_SUCCESS,
        payload: data,
      });
      console.log("Order Successfully Created", data);
    } catch (error) {
      dispatch({
        type: CREATE_ORDER_FAILURE,
        payload: error.message,
      });
      console.log(error);
    }
  };

  // Get Users Orders
  const getUsersOrders = async (jwt) => {
    dispatch({ type: GET_USERS_ORDERS_REQUEST });
    try {
      const { data } = await api.get(`/api/order/user`, {
        headers: { Authorization: `Bearer ${jwt}` },
      });

      dispatch({
        type: GET_USERS_ORDERS_SUCCESS,
        payload: data,
      });
      console.log("All Users Orders Successfully Featched", data);
    } catch (error) {
      dispatch({
        type: GET_USERS_ORDERS_FAILURE,
        payload: error.message,
      });
      console.log(error);
    }
  };

  const value = { ...state, createOrder };

  return (
    <OrderContext.Provider value={value}>
      {props.children}
    </OrderContext.Provider>
  );
};

export default OrderContextProvider;
