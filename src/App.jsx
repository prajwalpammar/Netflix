import { useState } from "react";
import "./App.css";
import LoginForm from "./components/LoginForm";

function App() {
  const [currentPage, setCurrentPage] = useState("home"); // "home" or "login"
  const movies = [
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=500&q=80",
  ];

  // Show login page
  if (currentPage === "login") {
    return <LoginForm onLoginSuccess={() => setCurrentPage("home")} />;
  }

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <img
          className="logo"
          src="https://upload.wikimedia.org/wikipedia/commons/7/75/Netflix_icon.svg"
          alt="Netflix"
        />

        <div className="nav-links">
          <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage("home"); }}>Home</a>
          <a href="#">TV Shows</a>
          <a href="#">Movies</a>
          <a href="#">New & Popular</a>
          <a href="#">My List</a>
          <button
            onClick={() => setCurrentPage("login")}
            style={{
              background: "#fff",
              color: "#000",
              border: "none",
              padding: "8px 16px",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
              marginLeft: "20px",
            }}
          >
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Unlimited Movies, TV Shows and More.</h1>

          <p>
            Watch anywhere. Cancel anytime.
            <br />
            Ready to watch? Join today and enjoy unlimited entertainment.
          </p>

          <div className="hero-buttons">
            <button className="btn play-btn">▶ Play</button>
            <button className="btn info-btn">ℹ More Info</button>
          </div>
        </div>
      </section>

      {/* Trending Movies */}
      <section className="movies">
        <h2>Trending Now</h2>

        <div className="movie-row">
          {movies.map((movie, index) => (
            <div className="movie-card" key={index}>
              <img src={movie} alt="Movie" />
            </div>
          ))}
        </div>
      </section>

      {/* Popular Movies */}
      <section className="movies">
        <h2>Popular on Netflix</h2>

        <div className="movie-row">
          {movies.map((movie, index) => (
            <div className="movie-card" key={index}>
              <img src={movie} alt="Movie" />
            </div>
          ))}
        </div>
      </section>

      {/* Action Movies */}
      <section className="movies">
        <h2>Action Movies</h2>

        <div className="movie-row">
          {movies.map((movie, index) => (
            <div className="movie-card" key={index}>
              <img src={movie} alt="Movie" />
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Netflix Clone | React + Vite</p>
      </footer>
    </>
  );
}

export default App;