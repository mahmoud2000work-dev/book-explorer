import React from "react";

function BookCard({ book }) {
  const info = book.volumeInfo;
  const thumbnail = info.imageLinks?.thumbnail || "https://via.placeholder.com/150";
  const title = info.title || "No title";
  const authors = info.authors?.join(", ") || "Authors not found";
  const rating = info.averageRating ? `⭐ ${info.averageRating}` : "No rating yet";
  const link = info.infoLink;

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg p-4 flex flex-col transition duration-300 hover:-translate-y-1">
      <img
        src={thumbnail}
        alt={title}
        loading="lazy"
        decoding="async"
        width={200}
        height={280}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "https://via.placeholder.com/200x280?text=No+Cover";
        }}
        className="rounded-lg mb-4 w-full h-56 object-cover"
      />

      <h3 className="font-semibold text-lg mb-1 line-clamp-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-2">{authors}</p>

      <p
        className="text-sm text-gray-700 mb-3"
        style={{
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
        aria-label={`description ${title}`}
      >
        {info.description || "No description found"}
      </p>

      <p className="text-yellow-500 text-sm mb-2">{rating}</p>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto text-center bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition"
      >
        More..
      </a>
    </div>
  );
}

export default BookCard;
