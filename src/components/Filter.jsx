import React from "react";

function Filter({ filterData,category,setCategory }) {

  const filterHandler = (title)=> {
    setCategory(title)
  }

  return (
    <div className="w-11/12 max-w-[1200px] mx-auto py-4 flex flex-wrap justify-center gap-3">
  {filterData.map((data) => (
    <button
      key={data.id}
      onClick={() => filterHandler(data.title)}
      className={`px-4 py-2 text-sm md:text-base font-medium transition-all duration-300
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-400
        shadow-sm
        ${
          category === data.title
            ? "text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md"
            : "text-slate-700 bg-white border border-slate-200 hover:bg-slate-50"
        }`}
    >
      {data.title}
    </button>
  ))}
</div>

  );
}

export default Filter;
