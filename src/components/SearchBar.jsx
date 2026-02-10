export default function SearchBar({ onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const value = e.target.search.value;
    if (value.trim()) onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit} className="search">
      <input name="search" placeholder="Buscar película..." />
      <button>Buscar</button>
    </form>
  );
}
