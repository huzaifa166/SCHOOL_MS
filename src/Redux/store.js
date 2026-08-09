import { configureStore } from "@reduxjs/toolkit";
import studentSlice from "./Studentslice/studentslices";

const store = configureStore({
  reducer: {
    studentSlice,
  },
});

export default store;