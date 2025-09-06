import { SET_PAGE_TYPE } from "./actionTypes";

// thunk action (requires redux-thunk middleware in store)
export const setPage = (pageType) =>  ({
  type: SET_PAGE_TYPE,
  pageType : pageType,
});