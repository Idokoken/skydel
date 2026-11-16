import { createContext, useReducer } from "react";
import {
  GET_RESTAURANTS_ORDER_REQUEST,
  GET_RESTAURANTS_ORDER_SUCCESS,
  GET_RESTAURANTS_ORDER_FAILURE,
  UPDATE_ORDER_STATUS_REQUEST,
  UPDATE_ORDER_STATUS_SUCCESS,
  UPDATE_ORDER_STATUS_FAILURE,
} from "./RestaurantOrderActions";
import { reducer, initialState } from "./RestaurantOrderReducer";
import { api } from "../../config/API";

export const RestaurantOrderContext = createContext();

const RestaurantOrderProvider = (props) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  //   Update Order Status
  const updateOrderStatus = async ({ orderId, orderSatatus, jwt }) => {
    dispatch({ type: UPDATE_ORDER_STATUS_REQUEST });
    try {
      const { data } = await api.put(
        `/api/admin/orders/edit/${orderId}/${orderSatatus}`,
        {},
        {
          headers: { Authorization: `Bearer ${jwt}` },
        },
      );

      dispatch({
        type: UPDATE_ORDER_STATUS_SUCCESS,
        payload: data,
      });
      console.log("Order Status Successfully Updated", data);
    } catch (error) {
      dispatch({
        type: UPDATE_ORDER_STATUS_FAILURE,
        payload: error.message,
      });
      console.log(error);
    }
  };

  //   Fetch Restaurants Order
  const fetchRestaurantsOrder = async ({ restaurantId, orderSatatus, jwt }) => {
    dispatch({ type: GET_RESTAURANTS_ORDER_REQUEST });
    try {
      const { data } = await api.get(
        `/api/admin/orders/restaurant/${restaurantId}`,
        { params: { order_status: orderSatatus } },
        {
          headers: { Authorization: `Bearer ${jwt}` },
        },
      );

      dispatch({
        type: GET_RESTAURANTS_ORDER_SUCCESS,
        payload: data,
      });
      console.log("Restaurants Order Successfully fetched", data);
    } catch (error) {
      dispatch({
        type: GET_RESTAURANTS_ORDER_FAILURE,
        payload: error.message,
      });
      console.log(error);
    }
  };

  const value = {
    ...state,
    updateOrderStatus,
    fetchRestaurantsOrder,
  };

  return (
    <RestaurantOrderContext.Provider value={value}>
      {props.children}
    </RestaurantOrderContext.Provider>
  );
};

export default RestaurantOrderProvider;
