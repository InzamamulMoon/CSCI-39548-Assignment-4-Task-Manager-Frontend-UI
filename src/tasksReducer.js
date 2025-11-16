export function tasksReducer(state, action) {
  switch (action.type) {
    case "SET_TASKS":
      return action.payload;

    case "ADD_TASK":
      return [...state, action.payload];

    case "DELETE_TASK":
      return state.filter((_, index) => index !== action.payload);

    case "UPDATE_TASK":
      return state.map((task, index) =>
        index === action.payload.index
          ? { ...task, ...action.payload.updates }
          : task
      );

    default:
      return state;
  }
}