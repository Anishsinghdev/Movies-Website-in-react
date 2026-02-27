import { useState } from "react";
import { movieapi } from "../services/movieapi";


function Searchbar({ setMovies, setError }) {
  const [movie, setmovie] = useState("");

  const callmovies= async ()=>{
   if (!movie) return;

  try {
    const data = await movieapi(movie);

    if (!data || data.Response === "False") {
      setError("No movies found");
      setMovies([]);
    } else {
      setError("");
      setMovies(data.Search || []);
    
    }

  } catch (error) {
    setError("Something went wrong",error);
    setMovies([]);
  }

  }

  return (
    <>
      <div className="w-150 ml-120">
        <div className="text-center">
          <h1 className="rounded-2xl" style={{ backgroundColor: "red" }}>
            Movies <span style={{ color: "orange" }}>Search</span> Website
          </h1>
        </div>
        <div>
          <input
          onChange={(e)=>setmovie(e.target.value)}
          value={movie}
            className="p-2 border-3 border-amber-600 w-132 rounded-sm"
            type="text"
            placeholder="Search movies..."
            name=""
            id=""
          />
          <button onClick={callmovies} className="border-b-blue-800 p-2 rounded-2xl bg-amber-600">
            Search
          </button>
        </div>
      </div>
    </>
  );
}

export default Searchbar;
