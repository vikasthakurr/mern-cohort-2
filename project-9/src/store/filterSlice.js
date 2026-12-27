import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  search: "",
  priority: "all",
  assignee: "all",
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setPriority: (state, action) => {
      state.priority = action.payload;
    },
    setAssignee: (state, action) => {
      state.assignee = action.payload;
    },
    clearSearch: (state) => {
      state.search = "";
    },
    clearFilters: (state) => {
      state.search = "";
      state.priority = "all";
      state.assignee = "all";
    },
  },
});
export const {
  setSearch,
  setPriority,
  setAssignee,
  clearSearch,
  clearFilters,
} = filterSlice.actions;

export default filterSlice.reducer;
