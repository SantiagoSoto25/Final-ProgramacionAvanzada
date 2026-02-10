import { useEffect, useState } from "react";
import { getPopularMovies, searchMovies } from "../api/tmdb";
import MovieGrid from "../components/MovieGrid";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import HomeButton from "../components/HomeButton";


export default function Home() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [query, setQuery] = useState("");
  const safePage = Math.min(page, 500);
  
  useEffect(() => {
    const fetchData = async () => {
      const data = query
        ? await searchMovies(query, page)
        : await getPopularMovies(page);

      setMovies(data.results);
      setTotalPages(Math.min(data.total_pages, 500));
    };

    fetchData();
  }, [page, query]);

  return (
    <>
      <SearchBar onSearch={(q) => {
        setQuery(q);
        setPage(1);
      }} />

      <HomeButton onReset={() => {
      setQuery("");
      setPage(1);
      }} />
      
      <MovieGrid movies={movies} />

      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </>
  );
}
