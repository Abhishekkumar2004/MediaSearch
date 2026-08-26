import React from "react";
import { useSelector } from "react-redux";
import CollectionCard from "../components/CollectionCard";

const CollectionPage = () => {
  const collection = useSelector((state) => state.collection.items);

  return (
    <div className="w-full px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mx-auto mb-8 max-w-7xl">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          My Collection
        </h1>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          {collection.length} saved{" "}
          {collection.length === 1 ? "item" : "items"}
        </p>
      </div>

      {/* Empty State */}
      {collection.length === 0 ? (
        <div className="flex min-h-64 items-center justify-center">
          <div className="text-center">
            <div className="mb-4 text-5xl">♡</div>

            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              Your collection is empty
            </h2>

            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Save photos or videos to see them here.
            </p>
          </div>
        </div>
      ) : (
        /* Collection Grid */
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {collection.map((item) => (
            <CollectionCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CollectionPage;