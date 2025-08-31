import { createSlice, createSelector } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./configureStore";

type FilterType = "all" | "active" | "completed";

export interface taskListState {
  list: Task[];
  notification: string;
  filter: FilterType;
}

const initialState: taskListState = {
  list: [],
  notification: "",
  filter: "all",
};

export const taskListSlice = createSlice({
  name: "taskList",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<string>) => {
      const undoneCount = state.list.filter((task) => !task.done).length;
      
      if (undoneCount >= 10) {
        state.notification = "Нельзя завести больше 10 невыполненных задач";
        return;
      }
      
      state.list.push({
        id: Date.now().toString(),
        header: action.payload,
        done: false,
      });
      state.notification = ""; 
    },
    completeTask: (state, action: PayloadAction<Task["id"]>) => {
      const task = state.list.find((x) => x.id === action.payload);

      if (task) {
        task.done = true;
      }
    },
    toggleTask: (state, action: PayloadAction<Task["id"]>) => {
      const task = state.list.find((x) => x.id === action.payload);

      if (task) {
        task.done = !task.done;

        if (task.done) {
          state.notification = `Задача "${task.header}" завершена`;
        }
      }
    },
    deleteTask: (state, action: PayloadAction<Task["id"]>) => {
      state.list = state.list.filter((x) => x.id !== action.payload);
    },
    setNotification: (state, action: PayloadAction<Task["header"]>) => {
      state.notification = `Задача "${action.payload}" завершена`;
    },
    clearNotification: (state) => {
      state.notification = "";
    },
    setFilter: (state, action: PayloadAction<FilterType>) => {
      state.filter = action.payload;
    },
  },
});

export const {
  addTask,
  completeTask,
  deleteTask,
  toggleTask,
  clearNotification,
  setFilter,
} = taskListSlice.actions;

export default taskListSlice.reducer;

const selectList = (state: RootState) => state.taskList.list;
const selectFilter = (state: RootState) => state.taskList.filter;

export const tasksSelector = createSelector(

  [selectList, selectFilter],
  (list, filter) => {
    console.log("Селектор пересчитывается!"); 
    if (filter === "active") {
      return list.filter((task) => !task.done);
    }
    if (filter === "completed") {
      return list.filter((task) => task.done);
    }
    return list;
  }
);
export const fullCount = (state: RootState) => state.taskList.list.length;

export const completeCount = (state: RootState) =>
  state.taskList.list.filter((x) => x.done).length;

export const uncompleteCount = (state: RootState) => 
  state.taskList.list.filter(task => !task.done).length;

export const getNotification = (state: RootState) =>
  state.taskList.notification;
