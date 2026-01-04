import axios from "axios";

const api = axios.create({
  baseURL: "https://www.googleapis.com/books/v1",
  timeout: 8000,
});

export async function searchBooks(query) {
  if (!query) return { items: [] };

  try {
    const encoded = encodeURIComponent(query);
    const response = await api.get(`/volumes?q=${encoded}&maxResults=30`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error?.message || "Failed to retrieve book results"
    );
  }
}

export async function getBookById(id) {
  try {
    const response = await api.get(`/volumes/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error?.message ||
        "Failed to retrieve details of the book"
    );
  }
}

export async function getDefaultBooks() {
  try {
    const response = await api.get(`/volumes?q=programming&maxResults=12`);
    return response.data;
  } catch (error) {
    console.error("Error fetching default books:", error);
    throw new Error(
      error.response?.data?.error?.message || "Failed to load default books"
    );
  }
}
