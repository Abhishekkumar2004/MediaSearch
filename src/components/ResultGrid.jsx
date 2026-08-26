import { useEffect } from "react";
import { fetchPhoto, fetchVideo } from "../api/mediaApi";
import {
  setLoading,
  setError,
  setResults,
} from "../redux/features/searchSlice";
import { useDispatch, useSelector } from "react-redux";
import ResultCard from "./ResultCard";

const ResultGrid = () => {
  const dispatch = useDispatch();

  const { activeTab, query, results, loading, error } = useSelector(
    (state) => state.search
  );

  const getData = async () => {
    if (!query.trim()) return;

    dispatch(setLoading(true));

    try {
      let data = [];

      if (activeTab === "Photos") {
        const response = await fetchPhoto(query);

        console.log("Photo Response:", response);
        console.log("Photo Results:", response.results);

        data = response.results.map((item) => ({
          id: item.id,
          type: "photo",
          title: item.alt_description,
          thumbnail: item.urls.small,
          src: item.urls.full,
          url: item.urls.raw,
        }));
      }

      if (activeTab === "Videos") {
        const response = await fetchVideo(query);

        console.log("Video Response:", response);
        console.log("Video Results:", response.videos);

        data = response.videos.map((item) => ({
          id: item.id,
          type: "video",
          title: item.user?.name || query,
          thumbnail: item.image,
          src: item.video_files?.[0]?.link,
          url: item.url,
        }));
      }

      dispatch(setResults(data));
    } catch (error) {
      console.error("API Error:", error);
      dispatch(setError(error.message));
    }
  };

  useEffect(() => {
    getData();
  }, [query, activeTab, dispatch]);

  // Error
  if (error) {
    return (
      <div className="flex min-h-52 items-center justify-center px-5 py-10">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-8 py-6 text-center">
          <p className="mb-1 text-sm font-medium text-red-400">
            Something went wrong
          </p>

          <h1 className="text-lg font-semibold text-red-300">
            {error}
          </h1>
        </div>
      </div>
    );
  }

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-52 items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--border)] border-t-[var(--accent)]" />

          <p className="text-sm font-medium text-[var(--text-secondary)]">
            Finding {activeTab.toLowerCase()}...
          </p>
        </div>
      </div>
    );
  }

  // No search
  if (!query.trim()) {
    return (
      <div className="flex min-h-52 items-center justify-center px-5">
        <div className="text-center">
          <div className="mb-3 text-4xl">🔍</div>

          <p className="text-lg font-semibold text-[var(--text-primary)]">
            Start searching
          </p>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Search for photos or videos to see results.
          </p>
        </div>
      </div>
    );
  }

  // No results
  if (results.length === 0) {
    return (
      <div className="flex min-h-52 items-center justify-center px-5">
        <div className="text-center">
          <div className="mb-3 text-4xl">😕</div>

          <p className="text-lg font-semibold text-[var(--text-primary)]">
            No results found
          </p>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Nothing found for{" "}
            <span className="font-semibold text-[var(--accent-hover)]">
              "{query}"
            </span>
          </p>
        </div>
      </div>
    );
  }

  // Results
  return (
    <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            {activeTab}
          </h2>

          <p className="text-sm text-[var(--text-secondary)]">
            Results for "{query}"
          </p>
        </div>

        <span className="rounded-full bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
          {results.length} results
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {results.map((item) => (
          <ResultCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default ResultGrid;