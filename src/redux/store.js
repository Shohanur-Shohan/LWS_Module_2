import { createStore, applyMiddleware } from "redux";
import rootReducer from "./rootReducer";

//create our first middleware
const myLogger = 10;
const store = createStore(rootReducer, applyMiddleware(myLogger));

export default store;
