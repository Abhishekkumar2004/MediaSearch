import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/features/searchSlice";

const SearchBar = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();

    dispatch(setQuery(text));
    setText("");
  };

  return (
    <div className="w-full px-5 py-6">
      <form
        onSubmit={submitHandler}
        className="mx-auto flex w-full max-w-4xl gap-3"
      >
        <input
          className="
            flex-1
            rounded-xl
            border border-[var(--border)]
            bg-[var(--bg-card)]
            px-5 py-3
            text-lg
            text-[var(--text-primary)]
            placeholder-[var(--text-secondary)]
            outline-none
            transition
            focus:border-[var(--accent)]
            focus:ring-2
            focus:ring-[var(--accent)]/30
          "
          type="text"
          placeholder="Search anything..."
          required
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          type="submit"
          className="
            rounded-xl
            bg-[var(--accent)]
            px-7 py-3
            text-lg
            font-semibold
            text-white
            shadow-lg
            transition-all
            duration-200
            hover:bg-[var(--accent-hover)]
            hover:shadow-[0_0_20px_rgba(99,102,241,0.35)]
            active:scale-95
          "
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;