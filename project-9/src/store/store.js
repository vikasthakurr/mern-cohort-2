import { configureStore } from "@reduxjs/toolkit";
import boardReducer from "./boardSlice.js";
import filterReducer from "./filterSlice.js";
import attendenceReducer from "./attendenceSlice.js";

const BOARD_KEY = "kanbanhub:board";
const ATTENDENCE_KEY = "kanbanhub:attendence";

function load(key) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : undefined;
  } catch {
    return undefined;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or unavailable: ignore
  }
}

const preloadedState = {};
const savedBoard = load(BOARD_KEY);
const savedAttendence = load(ATTENDENCE_KEY);
if (savedBoard?.columns && savedBoard?.cards) preloadedState.board = savedBoard;
if (savedAttendence?.byId) preloadedState.attendence = savedAttendence;

export const store = configureStore({
  reducer: {
    board: boardReducer,
    filter: filterReducer,
    attendence: attendenceReducer,
  },
  preloadedState,
});

// Only write a slice when it actually changed.
let prevBoard = store.getState().board;
let prevAttendence = store.getState().attendence;
store.subscribe(() => {
  const { board, attendence } = store.getState();
  if (board !== prevBoard) save(BOARD_KEY, (prevBoard = board));
  if (attendence !== prevAttendence) save(ATTENDENCE_KEY, (prevAttendence = attendence));
});
