import db from "../config/db.js";

/* ======================
   GET ALL PROJECTS
====================== */
export const getProjects = (req, res) => {
  const q = "SELECT * FROM projects";

  db.query(q, (err, data) => {
    if (err) {
      console.error("GET PROJECTS ERROR:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(data);
  });
};

/* ======================
   ADD PROJECT
====================== */
export const addProject = (req, res) => {
  const {
    p_name,
    image,
    description,
    tech_stack,
    github_link,
    live_link,
  } = req.body;

  // 🔴 Validation
  if (!p_name || !description) {
    return res.status(400).json({
      error: "Project name and description are required",
    });
  }

  const q = `
    INSERT INTO projects 
    (p_name, image, description, tech_stack, github_link, live_link)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const values = [
    p_name,
    image || null,
    description,
    tech_stack || null,
    github_link || null,
    live_link || null,
  ];

  db.query(q, values, (err, result) => {
    if (err) {
      console.error("ADD PROJECT ERROR:", err);
      return res.status(500).json({ error: "Failed to add project" });
    }

    res.status(201).json({
      message: "Project added successfully",
      projectId: result.insertId,
    });
  });
};

/* ======================
   UPDATE PROJECT
====================== */
export const updateProject = (req, res) => {
  const {
    p_name,
    image,
    description,
    tech_stack,
    github_link,
    live_link,
  } = req.body;

  const { id } = req.params;

  const q = `
    UPDATE projects SET
    p_name=?,
    image=?,
    description=?,
    tech_stack=?,
    github_link=?,
    live_link=?
    WHERE id=?
  `;

  db.query(
    q,
    [
      p_name,
      image,
      description,
      tech_stack,
      github_link,
      live_link,
      id,
    ],
    (err, result) => {
      if (err) {
        console.error("UPDATE PROJECT ERROR:", err);
        return res.status(500).json({ error: "Failed to update project" });
      }

      res.status(200).json({ message: "Project updated successfully" });
    }
  );
};

/* ======================
   DELETE PROJECT
====================== */
export const deleteProject = (req, res) => {
  const { id } = req.params;

  const q = "DELETE FROM projects WHERE id=?";

  db.query(q, [id], (err) => {
    if (err) {
      console.error("DELETE PROJECT ERROR:", err);
      return res.status(500).json({ error: "Failed to delete project" });
    }

    res.status(200).json({ message: "Project deleted successfully" });
  });
};
