import { createSlice, nanoid } from "@reduxjs/toolkit";
import { columns, cards } from "../data/seed.js";

const initialState = { columns, cards };

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    addCard: {
      reducer: (state, action) => {
        const { id, columnId, title, assignee, priority } = action.payload;
        const column = state.columns.find((c) => c.id === columnId);
        if (!column) return;
        state.cards[id] = { id, title, assignee, priority };
        column.cardIds.push(id);
      },
      prepare: ({ columnId, title, assignee, priority }) => ({
        payload: { id: nanoid(), columnId, title: title.trim(), assignee, priority },
      }),
    },
    deleteCard: (state, action) => {
      const id = action.payload;
      delete state.cards[id];
      state.columns.forEach((c) => {
        c.cardIds = c.cardIds.filter((cid) => cid !== id);
      });
    },
    // Move a card to a column, optionally at a given index.
    moveCard: (state, action) => {
      const { cardId, toColumnId, index } = action.payload;
      const to = state.columns.find((c) => c.id === toColumnId);
      if (!to || !state.cards[cardId]) return;
      state.columns.forEach((c) => {
        c.cardIds = c.cardIds.filter((cid) => cid !== cardId);
      });
      const at = index === undefined ? to.cardIds.length : index;
      to.cardIds.splice(at, 0, cardId);
    },
    resetBoard: () => initialState,
  },
});

export const { addCard, deleteCard, moveCard, resetBoard } = boardSlice.actions;
export default boardSlice.reducer;
