import db from "../config/db.js";

// GET ALL CERTIFICATES (PUBLIC)
export const getCertificates = (req, res) => {
  const q = "SELECT * FROM certificates";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

// ADD CERTIFICATE (ADMIN)
export const addCertificate = (req, res) => {
  const { c_name, image, year } = req.body;

  const q =
    "INSERT INTO certificates (c_name, image, year) VALUES (?, ?, ?)";

  db.query(q, [c_name, image, year], (err) => {
    if (err) return res.status(500).json(err);
    res.json("Certificate Added ✅");
  });
};

// UPDATE CERTIFICATE (ADMIN)
export const updateCertificate = (req, res) => {
  const { c_name, image, year } = req.body;

  const q =
    "UPDATE certificates SET c_name=?, image=?, year=? WHERE id=?";

  db.query(q, [c_name, image, year, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json("Certificate Updated ✏️");
  });
};

// DELETE CERTIFICATE (ADMIN)
export const deleteCertificate = (req, res) => {
  const q = "DELETE FROM certificates WHERE id=?";

  db.query(q, [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json("Certificate Deleted ❌");
  });
};
