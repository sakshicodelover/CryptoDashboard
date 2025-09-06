import { createStore, applyMiddleware } from "redux";
import rootReducer from "./reducers/Index.js";
import { thunk } from "redux-thunk";

// Apply thunk middleware to the store
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;