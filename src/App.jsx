import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Filter from "./components/Filter";
import Cards from "./components/Cards";
import { filterData } from "./data";
import { toast } from "react-toastify";
import Spinner from "./components/Spinner";

const apiUrl = import.meta.env.VITE_APIURL;

function App() {
  const [courses, setCourses] = useState({});
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(filterData[0].title);

  const fetchData = async () => {
    setLoading(true);
    try {
      let result = await fetch(apiUrl);
      let response = await result.json();
      console.log(response);

      setCourses(response.data);
    } catch (error) {
      toast.error("Something Went Wrong!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div className="bg-gradient-to-b from-slate-50 via-white to-slate-100 min-h-screen">
        {/* Navbar */}
        <div className="shadow-md bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          <Navbar />
        </div>

        {/* Main Section */}
        <div className="bg-gradient-to-b from-teal-50 via-sky-50 to-teal-100 min-h-screen">
  <div className="w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center gap-6 py-10">
    
    {/* Filter Section */}
    <div className="bg-white shadow-md p-4 w-full">
      <Filter
        filterData={filterData}
        category={category}
        setCategory={setCategory}
      />
    </div>

    {/* Content Section */}
    {loading ? (
      <div className="flex justify-center items-center w-full py-20">
        <div className="bg-white p-6 shadow-md">
          <Spinner />
        </div>
      </div>
    ) : (
      <div className="w-full bg-white p-6 shadow-md">
        <Cards courses={courses} category={category} />
      </div>
    )}
  </div>
</div>

      </div>
    </>
  );
}

export default App;
