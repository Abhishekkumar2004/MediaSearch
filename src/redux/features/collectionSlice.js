import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const initialState = {
  items: JSON.parse(localStorage.getItem("collection")) || [],
};

const collectionSlice = createSlice({
  name: "collection",

  initialState,

  reducers: {
    addCollection: (state, action) => {
      const alreadyExists = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (!alreadyExists) {
        state.items.push(action.payload);

        localStorage.setItem(
          "collection",
          JSON.stringify(state.items)
        );
      }
    },

    removeCollection: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );

      localStorage.setItem(
        "collection",
        JSON.stringify(state.items)
      );
    },

    clearCollection: (state) => {
      state.items = [];

      localStorage.removeItem("collection");
    },

    addedToast: () => {
      toast.success("Added to Collection", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });
    },

    removeToast: () => {
      toast.success("Removed from Collection successfully", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });
    },

    clearToast: () => {
      toast.success("Collection cleared successfully", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
      });
    },
  },
});

export const {
  addCollection,
  removeCollection,
  clearCollection,
  addedToast,
  removeToast,
  clearToast,
} = collectionSlice.actions;

export default collectionSlice.reducer;