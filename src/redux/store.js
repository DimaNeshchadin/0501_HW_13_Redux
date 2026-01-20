import { createStore } from "redux";
import filterReducer from './reducer';

const store = createStore(filterReducer);
export default store;