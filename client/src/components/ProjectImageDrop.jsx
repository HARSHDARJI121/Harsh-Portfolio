import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";

const ProjectImageDrop = ({ onUpload }) => {
  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "uploads");
    formData.append("cloud_name", "dtpm8rvum");

    const res = await axios.post(
      "https://api.cloudinary.com/v1_1/dtpm8rvum/image/uploads",
      formData
    );

    onUpload(res.data.secure_url); // 🔥 IMAGE URL
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/*": [] },
    multiple: false,
  });

  return (
    <div
      {...getRootProps()}
      style={{
        gridColumn: "1 / -1",
        border: "2px dashed #6366f1",
        padding: "20px",
        borderRadius: "12px",
        textAlign: "center",
        cursor: "pointer",
        background: isDragActive ? "#020617" : "transparent",
      }}
    >
      <input {...getInputProps()} />
      {isDragActive
        ? "Drop image here"
        : "Drag & drop project image or click"}
    </div>
  );
};

export default ProjectImageDrop;
