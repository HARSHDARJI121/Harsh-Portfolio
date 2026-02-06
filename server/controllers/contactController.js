import db from "../config/db.js";

export const addContactMessage = (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields required" });
  }

  const q =
    "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)";

  db.query(q, [name, email, message], (err) => {
    if (err) {
      console.error("CONTACT INSERT ERROR:", err);
      return res.status(500).json({ error: "DB error" });
    }
    res.status(201).json({ message: "Message saved" });
  });
};

export const getContactMessages = (req, res) => {
  db.query("SELECT * FROM contact_messages ORDER BY id DESC", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

export const deleteContactMessage = (req, res) => {
  const { id } = req.params;

  const q = "DELETE FROM contact_messages WHERE id = ?";

  db.query(q, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Message not found" });
    }

    res.status(200).json({ message: "Message deleted successfully" });
  });
};
