import { useState } from "react";
import Moviecard from "./components/Moviecard";
import Searchbar from "./components/Searchbar";

function App() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  return (
    <>
      <Searchbar setMovies={setMovies} setError={setError} />
      {error && <h3>{error}</h3>}
     
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {movies.map((movie) => (
            <Moviecard key={movie.imdbID} movie={movie} />
          ))}
        </div>
    
    </>
  );
}

export default App;
