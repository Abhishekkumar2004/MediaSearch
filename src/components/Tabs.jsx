import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["Photos", "Videos"];

  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);

  return (
    <div className="flex items-center gap-3 border-b border-[var(--border)] bg-[var(--bg-secondary)] px-5 py-4">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => dispatch(setActiveTab(tab))}
          className={`
            cursor-pointer
            rounded-xl
            px-6 py-2.5
            font-semibold
            uppercase
            tracking-wide
            transition-all
            duration-200
            active:scale-95

            ${
              activeTab === tab
                ? "bg-[var(--accent)] text-white shadow-lg shadow-indigo-500/20"
                : "bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--accent)]/20 hover:text-white"
            }
          `}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default Tabs;