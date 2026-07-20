import { useState } from "react";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login Successful");
    console.log(formData);
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit}>
        <h2>Sign In</h2>

        <input
          type="email"
          name="email"
          placeholder="Email or phone number"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Sign In</button>

        <p style={{ marginTop: "20px", color: "#b3b3b3" }}>
          New to Netflix?
          <span style={{ color: "#fff", cursor: "pointer" }}>
            {" "}
            Sign up now.
          </span>
        </p>
      </form>
    </div>
  );
}

export default RegistrationForm;