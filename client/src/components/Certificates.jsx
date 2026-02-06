import { useState } from "react";
import noImage from "../assets/no-image.png";

const Certificates = ({ data = [] }) => {
  const [preview, setPreview] = useState(null);

  return (
    <section className="certificates-container" id="certificates">
      <div className="certificates-header">
        <h2 className="certificates-title">Certificates</h2>
        <p className="certificates-subtitle">
          Professional certifications and achievements
        </p>
      </div>

      <div className="certificates-grid">
        {data.length === 0 ? (
          <p className="no-certificates">No certificates available</p>
        ) : (
          data.map((c) => (
            <div key={c.id} className="certificate-card">
              <div
                className="certificate-image"
                onClick={() => setPreview(c.image)}
              >
                <img
                  src={c.image}
                  alt={c.c_name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = noImage;
                  }}
                />
              </div>

              <div className="certificate-content">
                <h3 className="certificate-name">{c.c_name}</h3>
                <p className="certificate-year">{c.year}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* IMAGE MODAL */}
      {preview && (
        <div className="certificate-modal" onClick={() => setPreview(null)}>
          <img src={preview} alt="Certificate Preview" />
        </div>
      )}
    </section>
  );
};

export default Certificates;
