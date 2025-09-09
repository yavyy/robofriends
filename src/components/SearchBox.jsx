import React from "react";

const SearchBox = ({searchField, setSearchField}) => {
  return (
    <div className="text-center">
      <input
        className="border-blue-400 outline-0 border-2 bg-green-200 p-2 rounded"
        type="search"
        placeholder="Search robot"
        value={searchField}
        onChange={(e) => setSearchField(e.target.value)}
      />
    </div>
  )
}

export default SearchBox;