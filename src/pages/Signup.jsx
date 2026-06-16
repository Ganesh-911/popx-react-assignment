import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";
import InputField from "../components/InputField";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
  });

  const [agency, setAgency] = useState("");

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const isFormValid =
    formData.fullName.trim() !== "" &&
    formData.phone.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.password.trim() !== "" &&
    agency !== "";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isFormValid) return;

    navigate("/profile");
  };

  return (
    <MobileLayout>
      <form
        className="signup-page"
        onSubmit={handleSubmit}
      >
        <h1>
          Create your
          <br />
          PopX account
        </h1>

        <InputField
          label="Full Name"
          type="text"
          placeholder="Marry Doe"
          value={formData.fullName}
          onChange={handleChange("fullName")}
          required
        />

        <InputField
          label="Phone Number"
          type="tel"
          placeholder="Marry Doe"
          value={formData.phone}
          onChange={handleChange("phone")}
          required
        />

        <InputField
          label="Email Address"
          type="email"
          placeholder="Marry Doe"
          value={formData.email}
          onChange={handleChange("email")}
          required
        />

        <InputField
          label="Password"
          type="password"
          placeholder="Marry Doe"
          value={formData.password}
          onChange={handleChange("password")}
          required
        />

        <InputField
          label="Company Name"
          type="text"
          placeholder="Marry Doe"
          value={formData.company}
          onChange={handleChange("company")}
        />

        <div className="agency-group">
          <p>
            Are you an Agency? <span>*</span>
          </p>

          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="agency"
                checked={agency === "yes"}
                onChange={() => setAgency("yes")}
              />
              Yes
            </label>

            <label>
              <input
                type="radio"
                name="agency"
                checked={agency === "no"}
                onChange={() => setAgency("no")}
              />
              No
            </label>
          </div>
        </div>

        <button
          type="submit"
          className={`create-account-btn ${
            isFormValid ? "active-btn" : ""
          }`}
          disabled={!isFormValid}
        >
          Create Account
        </button>
      </form>
    </MobileLayout>
  );
}

export default Signup;