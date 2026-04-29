function SearchBar({ search, setSearch }) {
  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search recipes..."
        className="w-full p-3 pl-10 rounded-xl bg-white/5 border border-white/10
        text-white placeholder-gray-400
        focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <span className="absolute left-3 top-3 text-gray-400">
        🔍
      </span>
    </div>
  );
}

export default SearchBar;