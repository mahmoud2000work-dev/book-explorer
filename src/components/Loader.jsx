import React from "react";

function Loader({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow p-4 animate-pulse"
        >
          <div className="w-full h-56 skeleton rounded-lg mb-4"></div>

          <div className="h-4 skeleton rounded w-3/4 mb-2"></div>

          <div className="h-3 skeleton rounded w-1/2 mb-3"></div>

          <div className="h-3 skeleton rounded w-full mb-1"></div>
          <div className="h-3 skeleton rounded w-5/6 mb-4"></div>

          <div className="h-8 skeleton rounded w-full"></div>
        </div>
      ))}
    </div>
  );
}

export default Loader;
