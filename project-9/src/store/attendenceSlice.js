import { createSlice } from "@reduxjs/toolkit";

export const STATUS_ORDER = ["present", "remote", "absent"];

const initialState = {
  byId: {},
};

const attendenceSlice = createSlice({
  name: "attendence",
  initialState,
  reducers: {
    setStatus: (state, action) => {
      const { memberId, status } = action.payload;
      state.byId[memberId] = status;
    },
    // Move to the next status in STATUS_ORDER, wrapping around to the first.
    cycleStatus: (state, action) => {
      const { memberId } = action.payload;
      const index = STATUS_ORDER.indexOf(state.byId[memberId]);
      state.byId[memberId] = STATUS_ORDER[(index + 1) % STATUS_ORDER.length];
    },
  },
});

export const { setStatus, cycleStatus } = attendenceSlice.actions;
export default attendenceSlice.reducer;
