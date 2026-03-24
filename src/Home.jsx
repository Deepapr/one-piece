import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();
    
  return (
    <section className="home-hero">
      <div className="home-content">
        <h1 className="home-title">
          The Journey Begins
        </h1>

        <p className="home-subtitle">
          Follow Monkey D. Luffy and the Straw Hat Pirates
          on their quest for the legendary One Piece.
        </p>

        <button className="home-btn" onClick={() => navigate('/luffy')}>
          Explore Crew
        </button>
      </div>
    </section>
  );
}

export default Home;
