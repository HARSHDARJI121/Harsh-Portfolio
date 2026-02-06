import { useEffect, useState } from "react";
import API from "../services/api";

const AdminDashboard = () => {
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [messages, setMessages] = useState([]); // ✅ FIXED

  const [skillForm, setSkillForm] = useState({ skill_name: "", icon: "" });
  const [projectForm, setProjectForm] = useState({
    p_name: "",
    image: "",
    description: "",
    tech_stack: "",
    github_link: "",
    live_link: "",
  });
  const [certificateForm, setCertificateForm] = useState({
    c_name: "",
    image: "",
    year: "",
  });

  /* ================= FETCH ALL ================= */
  const fetchAll = async () => {
    const s = await API.get("/skills");
    const p = await API.get("/projects");
    const c = await API.get("/certificates");
    const m = await API.get("/contact"); // ✅ CONTACT MESSAGES

    setSkills(s.data);
    setProjects(p.data);
    setCertificates(c.data);
    setMessages(m.data);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  /* ================= SKILLS ================= */
  const addSkill = async (e) => {
    e.preventDefault();
    await API.post("/skills", skillForm);
    setSkillForm({ skill_name: "", icon: "" });
    fetchAll();
  };

  const deleteSkill = async (id) => {
    await API.delete(`/skills/${id}`);
    fetchAll();
  };

  /* ================= PROJECTS ================= */
  const addProject = async (e) => {
    e.preventDefault();
    await API.post("/projects", projectForm);
    setProjectForm({
      p_name: "",
      image: "",
      description: "",
      tech_stack: "",
      github_link: "",
      live_link: "",
    });
    fetchAll();
  };

  const deleteProject = async (id) => {
    await API.delete(`/projects/${id}`);
    fetchAll();
  };

  const getContactMessages = async (e) => {
    e.preventDefault();
    await API.post("/contact", contactForm);
    setContactForm({ name: "", email: "", message: "" });
    fetchAll();
  };

  /* ================= CERTIFICATES ================= */
  const addCertificate = async (e) => {
    e.preventDefault();
    await API.post("/certificates", certificateForm);
    setCertificateForm({ c_name: "", image: "", year: "" });
    fetchAll();
  };

  const deleteCertificate = async (id) => {
    await API.delete(`/certificates/${id}`);
    fetchAll();
  };

  /* ================= LOGOUT ================= */
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin-login";
  };

  return (
    <div className="dashboard-container">
      {/* HEADER */}
      <div className="dashboard-header">
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1 className="dashboard-title">Admin Dashboard</h1>
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        {/* ================= SKILLS ================= */}
        <div className="section-card">
          <h2 className="section-card-title">Manage Skills</h2>

          <form onSubmit={addSkill} className="form-grid">
            <input
              placeholder="Skill Name"
              className="form-input"
              value={skillForm.skill_name}
              onChange={(e) =>
                setSkillForm({ ...skillForm, skill_name: e.target.value })
              }
              required
            />
            <input
              placeholder="Icon Name (FaReact, FaNode)"
              className="form-input"
              value={skillForm.icon}
              onChange={(e) =>
                setSkillForm({ ...skillForm, icon: e.target.value })
              }
              required
            />
            <button type="submit" className="add-btn">
              Add Skill
            </button>
          </form>

          <div className="items-list">
            {skills.map((s) => (
              <div key={s.id} className="item-card">
                <strong>{s.skill_name}</strong>
                <button
                  onClick={() => deleteSkill(s.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>

    {/* ================= PROJECTS ================= */}
<div className="section-card">
  <h2 className="section-card-title">Manage Projects</h2>

  <form onSubmit={addProject} className="form-grid">
    <input
      placeholder="Project Name"
      className="form-input"
      value={projectForm.p_name}
      onChange={(e) =>
        setProjectForm({ ...projectForm, p_name: e.target.value })
      }
      required
    />

    <input
      placeholder="Image URL"
      className="form-input"
      value={projectForm.image}
      onChange={(e) =>
        setProjectForm({ ...projectForm, image: e.target.value })
      }
    />

    <textarea
      placeholder="Description"
      className="form-input"
      value={projectForm.description}
      onChange={(e) =>
        setProjectForm({ ...projectForm, description: e.target.value })
      }
      required
    />

    {/* 🔥 TECH STACK */}
    <input
      placeholder="Tech Stack (React, Node, MySQL)"
      className="form-input"
      value={projectForm.tech_stack}
      onChange={(e) =>
        setProjectForm({ ...projectForm, tech_stack: e.target.value })
      }
    />

    <input
      placeholder="GitHub Repository Link"
      className="form-input"
      value={projectForm.github_link}
      onChange={(e) =>
        setProjectForm({ ...projectForm, github_link: e.target.value })
      }
    />

    <input
      placeholder="Live Demo Link"
      className="form-input"
      value={projectForm.live_link}
      onChange={(e) =>
        setProjectForm({ ...projectForm, live_link: e.target.value })
      }
    />

    <button type="submit" className="add-btn" style={{ gridColumn: "1 / -1" }}>
      Add Project
    </button>
  </form>

  <div className="items-list">
    {projects.map((p) => (
      <div key={p.id} className="item-card">
        <div>
          <strong>{p.p_name}</strong>

          <div style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
            {p.description.substring(0, 70)}...
          </div>

          {/* 🔥 SHOW TECH STACK */}
          {p.tech_stack && (
            <div style={{ fontSize: "0.8rem", color: "#64748b" }}>
              Tech: {p.tech_stack}
            </div>
          )}
        </div>

        <button
          onClick={() => deleteProject(p.id)}
          className="delete-btn"
        >
          Delete
        </button>
      </div>
    ))}
  </div>
</div>


       {/* ================= CERTIFICATES ================= */}
<div className="section-card">
  <h2 className="section-card-title">Manage Certificates</h2>

  {/* ADD CERTIFICATE FORM */}
  <form onSubmit={addCertificate} className="form-grid">
    <input
      placeholder="Certificate Name"
      className="form-input"
      value={certificateForm.c_name}
      onChange={(e) =>
        setCertificateForm({
          ...certificateForm,
          c_name: e.target.value,
        })
      }
      required
    />

    <input
      placeholder="Image URL"
      className="form-input"
      value={certificateForm.image}
      onChange={(e) =>
        setCertificateForm({
          ...certificateForm,
          image: e.target.value,
        })
      }
      required
    />

    <input
      placeholder="Year"
      className="form-input"
      value={certificateForm.year}
      onChange={(e) =>
        setCertificateForm({
          ...certificateForm,
          year: e.target.value,
        })
      }
      required
    />

    <button type="submit" className="add-btn">
      Add Certificate
    </button>
  </form>

  {/* LIST CERTIFICATES */}
  <div className="items-list">
    {certificates.length === 0 ? (
      <p style={{ color: "var(--text-light)" }}>
        No certificates added yet
      </p>
    ) : (
      certificates.map((c) => (
        <div key={c.id} className="item-card">
          <div>
            <strong>{c.c_name}</strong>
            <div style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
              Year: {c.year}
            </div>
          </div>

          <button
            onClick={() => deleteCertificate(c.id)}
            className="delete-btn"
          >
            Delete
          </button>
        </div>
      ))
    )}
  </div>
</div>

        {/* ================= CONTACT MESSAGES ================= */}
        <div className="items-list">
          {messages.map((m) => (
            <div key={m.id} className="item-card">
              <div>
                <strong>{m.name}</strong>
                <div style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
                  {m.email}
                </div>
                <p style={{ marginTop: "0.5rem" }}>{m.message}</p>
                <small style={{ color: "#64748b" }}>
                  {new Date(m.created_at).toLocaleString()}
                </small>
              </div>

              <button
                className="delete-btn"
                onClick={async () => {
                  if (window.confirm("Delete this message?")) {
                    await API.delete(`/contact/${m.id}`);
                    fetchAll(); // refresh list
                  }
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
