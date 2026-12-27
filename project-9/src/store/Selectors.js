import { createSelector } from "@reduxjs/toolkit";

const selectBoard = (state) => state.board;
export const selectFilters = (state) => state.filter;

// Columns with their cards resolved and filtered by search/priority/assignee.
export const selectVisibleColumns = createSelector(
  [selectBoard, selectFilters],
  (board, { search, priority, assignee }) => {
    const q = search.trim().toLowerCase();
    return board.columns.map((column) => ({
      ...column,
      cards: column.cardIds
        .map((id) => board.cards[id])
        .filter(Boolean)
        .filter(
          (card) =>
            (!q || card.title.toLowerCase().includes(q)) &&
            (priority === "all" || card.priority === priority) &&
            (assignee === "all" || card.assignee === assignee),
        ),
    }));
  },
);

export const selectBoardStats = createSelector([selectBoard], (board) => {
  const total = Object.keys(board.cards).length;
  const done = board.columns.find((c) => c.id === "done")?.cardIds.length ?? 0;
  const high = Object.values(board.cards).filter((c) => c.priority === "high").length;
  return { total, done, high, percent: total ? Math.round((done / total) * 100) : 0 };
});
