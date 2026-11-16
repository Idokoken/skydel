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

export const initialState = {
  loading: false,
  error: null,
  success: null,
  orders: [],
};

export const OrderReducer = (state = initialState, action) => {
  switch (action.type) {
    case GET_USERS_ORDERS_REQUEST:
      return { ...state, loading: true, success: null, error: null };

    case GET_USERS_ORDERS_SUCCESS:
      return {
        ...state,
        loading: false,
        success: true,
        error: null,
        orders: action.payload,
      };

    case GET_USERS_ORDERS_FAILURE:
      return {
        ...state,
        loading: false,
        success: null,
        error: action.payload,
      };

    default:
      return state;
  }
};
