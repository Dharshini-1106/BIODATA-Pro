import { useState } from "react";
import "./index.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    school: "",
    address: "",
    degree: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [page, setPage] = useState("home");
  const [errors, setErrors] = useState({});
  
  // About page states
  const [aboutText, setAboutText] = useState("");
  const [profilePic, setProfilePic] = useState(null);

  const validate = () => {
    const newErrors = {};
    if (!formData.name || formData.name.length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    } else if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      newErrors.name = "Name can only contain letters and spaces";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }
    if (!formData.school) newErrors.school = "School Name is required";
    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.degree) newErrors.degree = "Degree is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setPage("home");
    }
  };

  // Handle About text change
  const handleAboutChange = (e) => {
    setAboutText(e.target.value);
  };

  // Handle profile picture upload
  const handleProfileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePic(URL.createObjectURL(file)); // preview the uploaded image
    }
  };

  return (
    <div className="app-container">
      <NavBar setPage={setPage} />

      <div className="content">
        {/* ========== HOME PAGE ========== */}
        {page === "home" && (
          <div className="home-page">
            <div className="form-container">
              <h2>Home Page - Fill Your Bio Data</h2>
              <form onSubmit={handleSubmit} className="form">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <span className="error">{errors.name}</span>}

                <input
                  type="text"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="error">{errors.email}</span>}

                <input
                  type="text"
                  name="school"
                  placeholder="School Name"
                  value={formData.school}
                  onChange={handleChange}
                />
                {errors.school && <span className="error">{errors.school}</span>}

                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={formData.address}
                  onChange={handleChange}
                />
                {errors.address && (
                  <span className="error">{errors.address}</span>
                )}

                <input
                  type="text"
                  name="degree"
                  placeholder="Degree"
                  value={formData.degree}
                  onChange={handleChange}
                />
                {errors.degree && <span className="error">{errors.degree}</span>}

                <button type="submit">Submit</button>
              </form>
            </div>

            {submitted && (
              <div className="table-container">
                <h2>Submitted Bio Data</h2>
                <table>
                  <tbody>
                    <tr>
                      <th>Field</th>
                      <th>Value</th>
                    </tr>
                    <tr>
                      <td>Name</td>
                      <td>{formData.name}</td>
                    </tr>
                    <tr>
                      <td>Email</td>
                      <td>{formData.email}</td>
                    </tr>
                    <tr>
                      <td>School</td>
                      <td>{formData.school}</td>
                    </tr>
                    <tr>
                      <td>Address</td>
                      <td>{formData.address}</td>
                    </tr>
                    <tr>
                      <td>Degree</td>
                      <td>{formData.degree}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ========== FORM PAGE ========== */}
        {page === "form" && (
          <div className="form-container">
            <h2>Form Page - Edit Your Submitted Bio Data</h2>
            <form onSubmit={handleSubmit} className="form">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="error">{errors.name}</span>}

              <input
                type="text"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error">{errors.email}</span>}

              <input
                type="text"
                name="school"
                placeholder="School Name"
                value={formData.school}
                onChange={handleChange}
              />
              {errors.school && <span className="error">{errors.school}</span>}

              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
              />
              {errors.address && (
                <span className="error">{errors.address}</span>
              )}

              <input
                type="text"
                name="degree"
                placeholder="Degree"
                value={formData.degree}
                onChange={handleChange}
              />
              {errors.degree && <span className="error">{errors.degree}</span>}

              <button type="submit">Update</button>
            </form>
          </div>
        )}

        {/* ========== ABOUT PAGE ========== */}
        {page === "about" && (
          <div className="form-container">
            <h2>About Me</h2>
            <input type="file" accept="image/*" onChange={handleProfileUpload} />
            {profilePic && (
              <img
                src={profilePic}
                alt="Profile"
                style={{ width: "150px", borderRadius: "50%", marginTop: "15px" }}
              />
            )}
            <textarea
              placeholder="Write something about yourself..."
              value={aboutText}
              onChange={handleAboutChange}
              style={{ marginTop: "15px", width: "100%", height: "100px", padding: "10px" }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function NavBar({ setPage }) {
  return (
    <nav className="navbar">
      <a onClick={() => setPage("home")}>Home</a>
      <a onClick={() => setPage("form")}>Form</a>
      <a onClick={() => setPage("about")}>About</a>
    </nav>
  );
}

export default App;
