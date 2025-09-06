import { ADD_TODO, TOGGLE_TODO,SET_PAGE_TYPE} from "../actions/actionTypes";

const initialState = {
  allIds: [],
  byIds: {},
  pageType : 'dashboard'
};

export default function(state = initialState, action) {
  console.log('reducer', action)
  switch (action.type) {
    case SET_PAGE_TYPE : {
      return{
        ...state,
        pageType : action.pageType
      }
    } 
    default:
      return state;
  }
}
