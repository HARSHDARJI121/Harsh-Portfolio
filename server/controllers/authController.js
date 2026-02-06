import db from "../config/db.js";
import jwt from "jsonwebtoken";

export const adminLogin = (req, res) => {
  const { email, password } = req.body;

  const q = "SELECT * FROM admin WHERE email=? AND password=?";
  db.query(q, [email, password], (err, data) => {
    if (err) return res.status(500).json(err);

    if (data.length === 0) {
      return res.status(401).json("Invalid Credentials");
    }

    const token = jwt.sign(
      { id: data[0].id },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    res.json({ token });
  });
};
