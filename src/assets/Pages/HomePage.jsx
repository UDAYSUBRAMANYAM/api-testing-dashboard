import './HomePage.css'
import { useNavigate } from "react-router-dom";
const HomePage = () => {
  const navigate = useNavigate();
 return (
    <div className="home-bg">
      <div className="glass-card">
        <h1 className="title">API Testing Dashboard</h1>
        <p className="subtitle">What do you want to test today?</p>
        
        <div className='button-row'>
          <button
            className="btn primary"
            onClick={() => navigate("/test-api")}
          >
            Let's Get Start
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage