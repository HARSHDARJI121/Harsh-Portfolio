import db from "../config/db.js";

export const getSkills = (req, res) => {
  db.query("SELECT * FROM skills", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

export const addSkill = (req, res) => {
  const { skill_name, icon } = req.body;

  const q = "INSERT INTO skills (skill_name, icon) VALUES (?, ?)";
  db.query(q, [skill_name, icon], (err) => {
    if (err) return res.status(500).json(err);
    res.json("Skill Added ✅");
  });
};

export const updateSkill = (req, res) => {
  const { skill_name, icon } = req.body;

  const q = "UPDATE skills SET skill_name=?, icon=? WHERE id=?";
  db.query(q, [skill_name, icon, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json("Skill Updated ✅");
  });
};

export const deleteSkill = (req, res) => {
  db.query(
    "DELETE FROM skills WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json("Skill Deleted ❌");
    }
  );
};
