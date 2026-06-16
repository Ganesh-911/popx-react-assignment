import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";

function Landing() {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <div className="landing-page">
        <div>
          <h1>Welcome to PopX</h1>

          <p>
            Lorem ipsum dolor sit amet,
            consectetur adipiscing elit.
          </p>
        </div>

        <div className="button-group">
          <button
            className="create-btn"
            onClick={() => navigate("/signup")}
          >
            Create Account
          </button>

          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}

export default Landing;