import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";
import InputField from "../components/InputField";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFormValid =
    email.trim() !== "" &&
    password.trim() !== "";

  const handleLogin = () => {
    navigate("/profile");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isFormValid) return;

    handleLogin();
  };

  return (
    <MobileLayout>
      <form
        className="form-page"
        onSubmit={handleSubmit}
      >
        <h1>
          Signin to your
          <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>

        <InputField
          label="Email Address"
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputField
          label="Password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className={`login-submit ${
            isFormValid ? "active-btn" : ""
          }`}
          disabled={!isFormValid}
        >
          Login
        </button>
      </form>
    </MobileLayout>
  );
}

export default Login;