import { useState, useEffect } from "react";
import { searchBooks, getDefaultBooks } from "./api/books";
import BookCard from "./components/BookCard";
import Loader from "./components/Loader";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDefault = async () => {
      setLoading(true);
      try {
        const data = await getDefaultBooks();
        setBooks(data.items || []);
      } catch (error) {
        console.error("Error fetching default books:", error);
        setError("Failed to load default books");
      } finally {
        setLoading(false);
      }
    };
    fetchDefault();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError("");

    try {
      const data = await searchBooks(query);
      setBooks(data.items || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-700">📚 Book Explorer</h1>

      <form onSubmit={handleSearch} className="flex justify-center gap-2 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search books by title or author..."
          className="border border-gray-300 rounded-lg p-2 w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Search
        </button>
      </form>

      {loading && <Loader count={8}/>}
      {error && <p className="text-center text-red-500">{error}</p>}

      <div
        className="
          grid
          gap-6
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          px-6
        "
      >
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default App;
