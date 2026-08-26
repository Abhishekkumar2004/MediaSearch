import React from "react";
import { useDispatch } from "react-redux";
import {
  addCollection,
  addedToast,
} from "../redux/features/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();

  const addToCollection = () => {
    dispatch(addCollection(item));
    dispatch(addedToast());
  };

  return (
    <div
      className="
        group w-full overflow-hidden rounded-2xl
        border border-[var(--border)]
        bg-[var(--bg-card)]
        shadow-lg
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[var(--accent)]/50
        hover:shadow-[0_10px_40px_rgba(99,102,241,0.15)]
      "
    >
      {/* Media */}
      <div className="relative overflow-hidden">
        <a
          href={item.url || item.src}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          {item.type === "photo" && (
            <img
              src={item.src}
              alt={item.title || "Photo"}
              className="
                h-64 w-full object-cover
                transition-transform duration-500
                group-hover:scale-105
              "
            />
          )}

          {item.type === "video" && (
            <video
              src={item.src}
              poster={item.thumbnail}
              controls
              className="h-64 w-full object-cover"
            />
          )}
        </a>

        {/* Save Button */}
        <button
          onClick={addToCollection}
          type="button"
          className="
            absolute right-3 top-3
            rounded-full
            border border-white/10
            bg-black/60
            px-4 py-2
            text-sm font-semibold text-white
            shadow-lg
            backdrop-blur-md
            transition-all duration-200
            hover:bg-[var(--accent)]
            hover:shadow-lg hover:shadow-indigo-500/30
            active:scale-90
          "
        >
          ♡ Save
        </button>

        {/* Media Type */}
        <span
          className="
            absolute bottom-3 left-3
            rounded-full
            bg-black/60
            px-3 py-1
            text-xs font-medium text-white
            backdrop-blur-md
          "
        >
          {item.type === "photo" ? "PHOTO" : "VIDEO"}
        </span>
      </div>

      {/* Details */}
      <div className="flex items-center justify-between gap-3 p-4">
        <h2
          className="
            truncate text-sm font-semibold
            text-[var(--text-primary)]
          "
        >
          {item.title || "Untitled"}
        </h2>

        <a
          href={item.url || item.src}
          target="_blank"
          rel="noopener noreferrer"
          className="
            shrink-0 rounded-lg
            bg-[var(--bg-secondary)]
            px-3 py-1.5
            text-xs font-semibold
            text-[var(--text-secondary)]
            transition-all duration-200
            hover:bg-[var(--accent)]
            hover:text-white
            active:scale-95
          "
        >
          Open ↗
        </a>
      </div>
    </div>
  );
};

export default ResultCard;