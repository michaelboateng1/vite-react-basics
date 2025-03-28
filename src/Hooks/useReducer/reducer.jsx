import { REMOVE_LOADING, AN_ERROR_OCCURED, DISPLAY_ERROR_MESSAGE, RECIVED_DATA } from "./types";

const reducer = (state, action) => {
  if (action.type === REMOVE_LOADING) {
    return { ...state, isLoading: false };
  }

  if (action.type === AN_ERROR_OCCURED) {
    return { ...state, isError: true };
  }

  if (action.type === DISPLAY_ERROR_MESSAGE) {
    return { ...state, errorMsg: action.payload };
  }

  if (action.type === RECIVED_DATA) {
    return { ...state, data: action.payload };
  }
};

export default reducer;
